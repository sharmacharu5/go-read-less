# Go Read-less: Read Less. Understand More. 🚀
> **An Educational, Beginner-Friendly Retrieval-Augmented Generation (RAG) Application**

Welcome to **Go Read-less**! This project is designed not just as a production-grade RAG application, but as an interactive masterclass in AI Engineering. It demonstrates how to upload documents (PDF, TXT, DOCX), process them into vector embeddings, index them with FAISS, and query them using Google's Gemini LLM.

---

## 📚 What is RAG (Retrieval-Augmented Generation)?

Traditional Large Language Models (LLMs) are limited to the knowledge they were trained on and cannot access your private documents. 

**RAG solves this by combining Retrieval with Generation:**
1. **Retrieval**: When you ask a question, RAG searches your private documents for the most relevant text chunks (using vector similarity search).
2. **Context Injection**: It takes those relevant chunks and pastes them into a prompt template alongside your question.
3. **Generation**: The LLM answers your question based *only* on the retrieved context, eliminating hallucinations and keeping answers strictly grounded in your documents.

---

## 🛠️ How Go Read-less Works (The 7-Step Pipeline)

```
[Uploaded Files (PDF/TXT/DOCX)]
         │
         ▼ (Step 1 & 2: Load & Extract Text)
  [Raw Document Text]
         │
         ▼ (Step 3: Cleaning & Normalization)
[Cleaned Text Corpus]
         │
         ▼ (Step 4: Recursive Chunking with Overlap)
  [Text Chunks] ──(chunk_size=500, overlap=100)
         │
         ▼ (Step 5: Vector Embeddings via Gemini)
[High-Dimensional Embeddings] ──(768/1536 Float Vectors)
         │
         ▼ (Step 6: FAISS Vector Indexing & Caching)
 [FAISS Vector Database]
         │
         ▼ (Step 7: Cosine Similarity Search + Gemini Chat)
 [Context-Aware Answers + Source Citations]
```

---

## 📁 Repository Structure

```
GoReadLess/
├── README.md               # Beginner-friendly guide and architecture breakdown
├── requirements.txt        # Production dependencies (LangChain, FAISS, Gemini)
├── .env.example            # Environment variable template
├── .gitignore              # Ignored files and cache directories
├── app.py                  # Main Streamlit application entry point
├── config.py               # Global configuration constants and settings
└── utils/                  # Modular Python business logic
    ├── document_loader.py  # PDF, TXT, and DOCX text extraction
    ├── text_splitter.py    # Recursive character text chunking
    ├── embedding.py       # Google Gemini embedding integration
    ├── vector_store.py     # FAISS index construction and similarity search
    ├── cache_manager.py    # MD5 document hashing and index caching
    ├── chat_engine.py     # Context injection & Gemini chat generation
    ├── prompt.py          # RAG prompt engineering templates
    ├── ui.py              # Dark glassmorphism Streamlit UI rendering
    ├── styles.py          # Custom CSS for dark glassmorphism styling
    └── helpers.py         # Error handling, formatting, and debug helpers
```

---

## ⚙️ Installation & Setup

### 1. Prerequisites
- Python 3.11 or 3.12 installed.
- A Google Gemini API Key (get one from [Google AI Studio](https://aistudio.google.com/)).

### 2. Clone and Setup Virtual Environment
```bash
# Navigate into the project folder
cd GoReadLess

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### 4. Configure Environment Variables
Copy `.env.example` to `.env` and insert your Gemini API key:
```bash
cp .env.example .env
```
Inside `.env`:
```env
GEMINI_API_KEY="your_actual_gemini_api_key_here"
```

---

## 🚀 How to Run the App

Start the Streamlit application:
```bash
streamlit run app.py
```
Open your browser at `http://localhost:8501`.

---

## ❓ Frequently Asked Questions & Common Errors

1. **Invalid API Key Error**: Ensure `GEMINI_API_KEY` is set correctly in `.env` or passed via Streamlit sidebar.
2. **FAISS Build Error / OpenMP Error**: If using macOS or Linux, ensure `faiss-cpu` is installed.
3. **Corrupted PDF / Encrypted PDF**: The document loader will catch encrypted files and prompt you to supply an unencrypted version.

---

## 🔮 Future Improvements & Scalability

This architecture is built cleanly to support future extensions without refactoring:
- **Conversation Memory**: Multi-turn history buffer.
- **Hybrid Search**: Combining keyword search (BM25) with vector similarity (Dense + Sparse retrieval).
- **Reranking**: Cross-encoder reranking (e.g., Cohere or BGE reranker).
- **OCR Support**: Extracting text from image PDFs using Tesseract or Gemini Vision.
