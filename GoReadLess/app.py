"""
Go Read-less - Main Application Entry Point
====================================================
Tagline: "Read Less. Understand More."
====================================================
TEACHING MOMENT: Orchestrating an End-to-End RAG System
----------------------------------------------------
This app ties together all modular components:
1. Document Loader (PDF/TXT/DOCX extraction)
2. Text Splitter (Chunking with overlap)
3. Embedding Manager (Gemini / HuggingFace vector generation)
4. Vector Store (FAISS similarity indexing)
5. Cache Manager (MD5 hashing to reuse pre-computed FAISS indexes)
6. Chat Engine (Context-injected grounded Q&A)
7. UI Renderers & Developer Mode Debugger
"""

import streamlit as st
import os
import config
from utils.document_loader import DocumentLoader
from utils.text_splitter import CustomTextSplitter
from utils.embedding import GeminiEmbeddingManager
from utils.vector_store import FAISSVectorStore
from utils.cache_manager import CacheManager
from utils.chat_engine import ChatEngine
from utils.helpers import FriendlyErrorHandler
from utils.styles import GLASSMORPHISM_CSS
from utils.ui import render_pipeline_status, render_retrieved_chunks, render_developer_mode

# Set Streamlit Page Configuration
st.set_page_config(
    page_title="Go Read-less | Read Less. Understand More.",
    page_icon="📖",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Apply Dark Glassmorphic CSS Styling
st.markdown(GLASSMORPHISM_CSS, unsafe_allow_html=True)

# Initialize Session State Variables
if "vector_store" not in st.session_state:
    st.session_state.vector_store = None
if "pipeline_stats" not in st.session_state:
    st.session_state.pipeline_stats = None
if "messages" not in st.session_state:
    st.session_state.messages = []
if "last_retrieved" not in st.session_state:
    st.session_state.last_retrieved = []
if "last_prompt" not in st.session_state:
    st.session_state.last_prompt = ""

# Sidebar - Configuration & Mentorship Notes
with st.sidebar:
    st.title("📖 Go Read-less")
    st.caption("Read Less. Understand More.")
    st.markdown("---")
    
    api_key_input = st.text_input(
        "Gemini API Key", 
        value=config.GEMINI_API_KEY, 
        type="password",
        help="Enter your Gemini API key from https://aistudio.google.com/"
    )
    
    st.markdown("---")
    st.markdown("### 💡 RAG Architecture Guide")
    st.markdown("""
    - **Chunking**: Breaks text into 500-character pieces with 100-character overlap.
    - **Embeddings**: Converts text into mathematical vectors capturing semantic meaning.
    - **FAISS**: Performs cosine similarity search to find top matching chunks.
    - **Context Injection**: Pastes retrieved chunks into Gemini prompt for grounded answers.
    """)

# Main UI Header
st.markdown("""
<div class="glass-card" style="text-align: center; padding: 32px;">
    <h1 style="margin: 0; font-size: 2.5rem; background: linear-gradient(135deg, #38bdf8, #818cf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
        GO READ-LESS
    </h1>
    <p style="color: #94a3b8; font-size: 1.2rem; margin-top: 6px;">Read Less. Understand More.</p>
</div>
""", unsafe_allow_html=True)

# Document Upload Section
st.markdown("### 📂 Upload Documents")
uploaded_files = st.file_uploader(
    "Drag & Drop OR Browse Files",
    type=["pdf", "txt", "docx"],
    accept_multiple_files=True,
    help="Supports PDF, TXT, and DOCX files."
)

if uploaded_files:
    if st.button("🚀 Process Documents", type="primary", use_container_width=True):
        with st.spinner("Processing documents through RAG pipeline..."):
            try:
                # TEACHING MOMENT: Caching with MD5 Hashes
                # We hash raw file bytes to determine if we can reuse a pre-computed FAISS index!
                cache_mgr = CacheManager(config.CACHE_DIR)
                files_bytes = [f.getvalue() for f in uploaded_files]
                doc_hash = cache_mgr.compute_file_hash(files_bytes)

                if cache_mgr.is_cached(doc_hash):
                    st.toast("⚡ Loaded pre-computed FAISS index from cache!", icon="💾")
                    cached_data = cache_mgr.load_cache(doc_hash)
                    
                    # Restore vector store and stats
                    embedding_mgr = GeminiEmbeddingManager(api_key=api_key_input)
                    vstore = FAISSVectorStore(cached_data["dimension"])
                    vstore.index = cached_data["faiss_index"]
                    vstore.metadata_store = cached_data["metadata_store"]

                    st.session_state.vector_store = vstore
                    st.session_state.pipeline_stats = cached_data["stats"]
                    st.session_state.embedding_mgr = embedding_mgr
                else:
                    # Step 1 & 2: Load Files and Extract Text
                    all_docs = []
                    for file in uploaded_files:
                        docs = DocumentLoader.load_file(file, file.name)
                        all_docs.extend(docs)

                    if not all_docs:
                        st.error("No text could be extracted from the uploaded files.")
                        st.stop()

                    # Step 3: Clean Text
                    for d in all_docs:
                        d["text"] = DocumentLoader.clean_text(d["text"])

                    # Step 4: Split into Chunks with Overlap
                    splitter = CustomTextSplitter(chunk_size=config.CHUNK_SIZE, chunk_overlap=config.CHUNK_OVERLAP)
                    chunks = splitter.split_documents(all_docs)

                    # Step 5: Generate Embeddings
                    embedding_mgr = GeminiEmbeddingManager(api_key=api_key_input)
                    chunk_texts = [c["text"] for c in chunks]
                    embeddings = embedding_mgr.embed_texts(chunk_texts)

                    # Step 6: Build FAISS Index
                    dimension = len(embeddings[0]) if embeddings else 768
                    vstore = FAISSVectorStore(dimension=dimension)
                    vstore.add_documents(chunks, embeddings)

                    # Pipeline Statistics
                    stats = {
                        "chunk_size": config.CHUNK_SIZE,
                        "chunk_overlap": config.CHUNK_OVERLAP,
                        "total_chunks": len(chunks),
                        "embedding_model": embedding_mgr.model_name,
                        "embedding_dim": dimension,
                        "sample_embedding": embeddings[0] if embeddings else [0.0]*10,
                        "vector_count": vstore.count(),
                        "avg_chunk_len": int(sum(len(c["text"]) for c in chunks) / max(1, len(chunks))),
                        "metadata": [{"source": c["source"], "page": c["page"]} for c in chunks[:5]]
                    }

                    # Cache newly generated index
                    cache_mgr.save_cache(doc_hash, vstore, chunks, stats)

                    st.session_state.vector_store = vstore
                    st.session_state.pipeline_stats = stats
                    st.session_state.embedding_mgr = embedding_mgr

                st.success("Documents processed successfully!")

            except Exception as e:
                err = FriendlyErrorHandler.format_error("EMBEDDING_FAILURE", str(e))
                st.markdown(f"""
                <div class="error-card">
                    <h4>⚠️ {err['title']}</h4>
                    <p><strong>Why it happened:</strong> {err['why']}</p>
                    <p><strong>How to fix it:</strong> {err['fix']}</p>
                </div>
                """, unsafe_allow_html=True)

# Display Educational 7-Step Pipeline Status
if st.session_state.pipeline_stats:
    render_pipeline_status(st.session_state.pipeline_stats)

st.markdown("---")

# Q&A & Conversation History Section
st.markdown("### 💬 Ask Go Read-less")

# Render ChatGPT-style conversation history
for msg in st.session_state.messages:
    with st.chat_message(msg["role"]):
        st.write(msg["content"])

user_query = st.chat_input("Ask a question about your uploaded documents...")

if user_query:
    if not st.session_state.vector_store:
        st.warning("Please upload and process documents first!")
    else:
        # Display User Message
        st.session_state.messages.append({"role": "user", "content": user_query})
        with st.chat_message("user"):
            st.write(user_query)

        with st.chat_message("assistant"):
            with st.spinner("Searching FAISS vector database and generating grounded answer..."):
                # 1. Embed user query
                query_embedding = st.session_state.embedding_mgr.embed_query(user_query)

                # 2. Retrieve Top K Chunks via Cosine Similarity
                retrieved = st.session_state.vector_store.similarity_search(query_embedding, top_k=config.TOP_K_RESULTS)
                st.session_state.last_retrieved = retrieved

                # 3. Generate Grounded Response using Gemini
                chat_engine = ChatEngine(api_key=api_key_input)
                result = chat_engine.generate_response(
                    query=user_query,
                    retrieved_chunks=retrieved,
                    conversation_history=st.session_state.messages[:-1]
                )

                st.session_state.last_prompt = result["prompt_used"]

                # Display Answer in card
                st.markdown(f"""
                <div class="glass-card" style="border-left: 4px solid #38bdf8;">
                    <div style="font-weight: 600; color: #38bdf8; margin-bottom: 8px;">💡 Answer</div>
                    <div style="font-size: 1.05rem; line-height: 1.6;">{result['answer']}</div>
                </div>
                """, unsafe_allow_html=True)

                # Render Sources
                if result["sources"]:
                    st.markdown("**Sources Referenced:**")
                    for s in result["sources"]:
                        st.caption(f"📄 `{s['source']}` (Page {s['page']}) — Similarity: {s['similarity']:.2%}")

                st.session_state.messages.append({"role": "assistant", "content": result["answer"]})

# Display Top 3 Retrieved Chunks
if st.session_state.last_retrieved:
    render_retrieved_chunks(st.session_state.last_retrieved)

# Display Developer Mode / Debug Panel
if st.session_state.pipeline_stats:
    debug_payload = {
        "prompt": st.session_state.last_prompt,
        "retrieved_chunks": st.session_state.last_retrieved,
        "embedding_model": st.session_state.pipeline_stats.get("embedding_model"),
        "embedding_dim": st.session_state.pipeline_stats.get("embedding_dim"),
        "vector_count": st.session_state.pipeline_stats.get("vector_count"),
        "total_chunks": st.session_state.pipeline_stats.get("total_chunks"),
        "avg_chunk_len": st.session_state.pipeline_stats.get("avg_chunk_len"),
        "metadata": st.session_state.pipeline_stats.get("metadata")
    }
    render_developer_mode(debug_payload)
