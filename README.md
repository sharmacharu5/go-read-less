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

## 📁 Project Structure

```text
├── server.ts             # Express backend server (RAG engine, DB setup, Gemini API, Auth, Evaluation)
├── src/                  # React frontend application
│   ├── App.tsx           # Main application view & navigation
│   ├── main.tsx          # React entry point
│   ├── types.ts          # Shared TypeScript interfaces & types
│   ├── index.css         # Global Tailwind CSS styles
│   └── components/       # UI Components
│       ├── Navbar.tsx             # Header bar with theme toggle & user auth status
│       ├── ChatSection.tsx        # Interactive RAG chat interface
│       ├── UploadArea.tsx         # Drag-and-drop document uploader
│       ├── RetrievedChunks.tsx    # Source citation & document chunk inspector
│       ├── ConceptExplainer.tsx   # AI-generated concept simplifications
│       ├── EducationalPipeline.tsx# Visual step-by-step breakdown of RAG processing
│       ├── UserDashboard.tsx      # User profile, history & document management
│       ├── AdminDashboard.tsx     # System evaluation & benchmark dashboard
│       ├── AdminLoginForm.tsx     # Admin authentication form
│       ├── AuthModal.tsx          # Login & registration modal
│       └── DeveloperMode.tsx      # Technical debug inspector & toggle
├── data/                 # SQLite database storage directory (data/app.db)
├── package.json          # Dependencies and scripts
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
└── .env.example          # Environment variables template
```

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Lucide React, Framer Motion
- **Backend**: Node.js, Express.js (`server.ts`), Multer (file handling)
- **AI / Embeddings**: Google Gemini API (`@google/genai` SDK)
  - Text Generation: `gemini-2.5-flash`
  - Embeddings: `text-embedding-004`
- **Database**: SQLite (`better-sqlite3` stored in `data/app.db`)
- **Document Parsers**: `pdf-parse` (PDF), `mammoth` (DOCX), native utf-8 parsing (TXT)

---

## ⚙️ Environment Configuration

Create a `.env` file in the root directory (or use `.env.example` as a reference) and set your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
NODE_ENV=development
```

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run in Development Mode

Starts the Express server with embedded Vite middleware on `http://localhost:3000`:

```bash
npm run dev
```

### 3. Build for Production

Compiles the React frontend with Vite and packages the Express server with `esbuild`:

```bash
npm run build
```

### 4. Start Production Server

```bash
npm run start
```

---

## ✨ Key Features

1. **Multi-Format Document Ingestion**: Upload PDF, DOCX, and TXT files.
2. **Smart Text Chunking & Embeddings**: Automated paragraph-aware sliding window chunking (~500 chars with ~100 char overlap) and vector embedding via `text-embedding-004`.
3. **Hybrid RAG Chat**: Cosine similarity retrieval with query expansion (synonym & contextual expansion) and LLM synthesis.
4. **Source Chunk Transparency**: Inspect exact document chunks, similarity scores, and citations used to answer each query.
5. **User Accounts & Persistence**: Secure password hashing (`bcryptjs`) and JWT sessions storing chat history and uploaded documents in SQLite.
6. **Automated Evaluation Benchmark**: Integrated `/api/admin/evaluate` endpoint to test retrieval precision, response latency, ground-truth match scores, and answer faithfulness.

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


## 📜 License

MIT License.
