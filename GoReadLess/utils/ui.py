"""
Streamlit UI Rendering Functions
====================================================
TEACHING MOMENT: Visualizing RAG Pipeline Mechanics
----------------------------------------------------
Displaying internal vector stats (dimensions, sample vectors, chunk counts) 
demystifies the RAG pipeline for learners.
"""

import streamlit as st
from typing import Dict, Any, List

def render_pipeline_status(stats: Dict[str, Any]):
    """
    Renders the 7-Step Educational Pipeline status after document processing.
    """
    st.markdown("### 🛠️ Educational RAG Pipeline")
    
    steps = [
        ("Step 1: Loading Files", "✓", "Raw files loaded into buffer."),
        ("Step 2: Extracting Text", "✓", "Text extracted from PDF/TXT/DOCX."),
        ("Step 3: Cleaning Text", "✓", "Normalized spaces and removed control characters.")
    ]

    for title, status, desc in steps:
        st.markdown(f"""
        <div class="pipeline-step">
            <div>
                <strong>{title}</strong>
                <div style="color: #94a3b8; font-size: 0.85rem;">{desc}</div>
            </div>
            <div class="step-success">{status}</div>
        </div>
        """, unsafe_allow_html=True)

    # Step 4: Splitting into Chunks
    st.markdown(f"""
    <div class="pipeline-step">
        <div>
            <strong>Step 4: Splitting into Chunks</strong>
            <div style="color: #94a3b8; font-size: 0.85rem;">
                Chunk Size: <code>{stats.get('chunk_size', 500)}</code> | 
                Overlap: <code>{stats.get('chunk_overlap', 100)}</code> | 
                Total Chunks: <strong>{stats.get('total_chunks', 0)}</strong>
            </div>
        </div>
        <div class="step-success">✓</div>
    </div>
    """, unsafe_allow_html=True)

    # Step 5: Generating Embeddings
    sample_emb = stats.get('sample_embedding', [0.0]*10)[:10]
    sample_str = ", ".join([f"{v:.4f}" for v in sample_emb])
    st.markdown(f"""
    <div class="pipeline-step">
        <div>
            <strong>Step 5: Generating Embeddings</strong>
            <div style="color: #94a3b8; font-size: 0.85rem;">
                Model: <code>{stats.get('embedding_model', 'Gemini')}</code> | 
                Dimension: <code>{stats.get('embedding_dim', 768)}</code>
            </div>
            <div style="margin-top: 6px;">
                <span style="color: #cbd5e1; font-size: 0.8rem;">Sample Embedding (First 10 values):</span><br/>
                <span class="vector-badge">[{sample_str}...]</span>
            </div>
        </div>
        <div class="step-success">✓</div>
    </div>
    """, unsafe_allow_html=True)

    # Step 6: Building FAISS Index
    st.markdown(f"""
    <div class="pipeline-step">
        <div>
            <strong>Step 6: Building FAISS Index</strong>
            <div style="color: #94a3b8; font-size: 0.85rem;">
                Indexed Vectors: <strong>{stats.get('vector_count', 0)}</strong>
            </div>
        </div>
        <div class="step-success">✓</div>
    </div>
    """, unsafe_allow_html=True)

    # Step 7: Ready to Chat
    st.markdown("""
    <div class="pipeline-step" style="border-color: rgba(52, 211, 153, 0.4); background: rgba(16, 185, 129, 0.1);">
        <div>
            <strong style="color: #34d399;">Step 7: Ready to Chat</strong>
            <div style="color: #a7f3d0; font-size: 0.85rem;">Your vector database is active and primed for grounded Q&A!</div>
        </div>
        <div class="step-success">🚀</div>
    </div>
    """, unsafe_allow_html=True)

def render_retrieved_chunks(chunks: List[Dict[str, Any]]):
    """
    Displays the Top 3 Retrieved Chunks with similarity scores.
    """
    st.markdown("### 🔍 Top Retrieved Document Chunks")
    for idx, c in enumerate(chunks, start=1):
        score = c.get("similarity_score", 0.0)
        source = c.get("source", "Unknown")
        page = c.get("page", 1)
        text = c.get("text", "")

        st.markdown(f"""
        <div class="glass-card" style="padding: 16px; margin-bottom: 12px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-weight: 600; color: #38bdf8;">Chunk #{idx} (Source: {source}, Page {page})</span>
                <span class="vector-badge">Similarity: {score:.2%}</span>
            </div>
            <div style="font-size: 0.9rem; color: #e2e8f0; line-height: 1.5;">{text}</div>
        </div>
        """, unsafe_allow_html=True)

def render_developer_mode(debug_data: Dict[str, Any]):
    """
    Renders the Developer Mode / Debug Panel accordion.
    """
    with st.expander("🛠️ Developer Mode (RAG Debug Panel)", expanded=False):
        st.markdown("#### 1. Complete Prompt Sent to Gemini")
        st.code(debug_data.get("prompt", "N/A"), language="markdown")

        st.markdown("#### 2. Retrieved Chunks Data")
        st.json(debug_data.get("retrieved_chunks", []))

        st.markdown("#### 3. Similarity Scores")
        scores = [f"Chunk #{i+1}: {c.get('similarity_score', 0.0):.4f}" for i, c in enumerate(debug_data.get("retrieved_chunks", []))]
        st.write(scores)

        st.markdown("#### 4. Embedding Information")
        st.write(f"Embedding Model: {debug_data.get('embedding_model', 'Gemini')}")
        st.write(f"Embedding Dimension: {debug_data.get('embedding_dim', 768)}")

        st.markdown("#### 5. Number of Indexed Vectors")
        st.write(f"Total Vectors in FAISS: {debug_data.get('vector_count', 0)}")

        st.markdown("#### 6. Chunk Statistics")
        st.write(f"Total Chunks: {debug_data.get('total_chunks', 0)}")
        st.write(f"Average Chunk Length: {debug_data.get('avg_chunk_len', 0)} characters")

        st.markdown("#### 7. Retrieved Document Metadata")
        st.json(debug_data.get("metadata", []))
