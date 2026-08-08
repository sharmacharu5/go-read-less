"""
Go Read-less - Global Configuration Settings
====================================================
TEACHING MOMENT: Configuration Management in RAG Systems
----------------------------------------------------
In AI engineering, hardcoding parameters (like chunk size, overlap, or model names)
makes systems fragile and difficult to optimize. 

This configuration module centralizes all hyper-parameters so you can experiment with:
1. Chunk sizes (larger chunks = more context, but higher noise and cost).
2. Chunk overlaps (preserves semantic context across split boundaries).
3. Retrieval parameters (Top-K chunks sent to the LLM).
"""

import os
from dotenv import load_dotenv

# Load environment variables from .env file automatically
load_dotenv()

# ====================================================
# API & MODEL CONFIGURATIONS
# ====================================================

# Gemini API Key loaded from environment
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

# We use Gemini 3.6 Flash for quick, grounded generation
LLM_MODEL_NAME = "gemini-3.6-flash"

# Embedding model converts text chunks into mathematical vectors.
# Gemini's standard embedding model outputs dense 768-dimensional vectors.
EMBEDDING_MODEL_NAME = "models/embedding-001"
FALLBACK_EMBEDDING_MODEL = "all-MiniLM-L6-v2"

# ====================================================
# CHUNKING HYPER-PARAMETERS
# ====================================================

# CHUNK_SIZE: The maximum length (in characters) of a single text chunk.
# Why 500? Smaller chunks produce focused embeddings, making retrieval more accurate.
CHUNK_SIZE = 500

# CHUNK_OVERLAP: The number of characters that overlap between consecutive chunks.
# Why overlap? If a crucial sentence is cut in half at a chunk boundary, 
# semantic meaning is lost. Overlapping preserves boundary context!
CHUNK_OVERLAP = 100

# ====================================================
# RETRIEVAL HYPER-PARAMETERS
# ====================================================

# TOP_K_RESULTS: The number of most relevant chunks retrieved from FAISS for each question.
# Top 3 strikes a great balance between providing complete context and staying concise.
TOP_K_RESULTS = 3

# ====================================================
# CACHE CONFIGURATIONS
# ====================================================

# Directory where pre-computed FAISS index files are saved to disk.
CACHE_DIR = os.path.join(os.path.dirname(__file__), ".vector_cache")
