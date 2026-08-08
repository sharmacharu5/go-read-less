"""
Cache Manager Module
====================================================
TEACHING MOMENT: How Caching Works in Vector RAG Systems
----------------------------------------------------
1. Problem:
   Embedding thousands of pages using LLM APIs consumes time and API quota. 
   Re-embedding the exact same document every time a user refreshes or re-uploads is wasteful.

2. Solution: MD5 Cryptographic Hashing & Index Serialization
   - We generate a unique MD5 hash based on the raw byte content of uploaded files.
   - Hash = MD5(file_bytes_1 + file_bytes_2 + ...)
   - If a FAISS vector index matching this hash exists in `.vector_cache/`, 
     we load the saved index directly from disk!
   - This bypasses text extraction, chunking, and API embedding calls entirely!
"""

import os
import hashlib
import pickle
from typing import Optional, Dict, Any, Tuple

class CacheManager:
    def __init__(self, cache_dir: str = "./.vector_cache"):
        self.cache_dir = cache_dir
        os.makedirs(self.cache_dir, exist_ok=True)

    @staticmethod
    def compute_file_hash(files_data: list) -> str:
        """
        Computes an MD5 hex digest from raw file contents.
        """
        hasher = hashlib.md5()
        for item in files_data:
            if isinstance(item, bytes):
                hasher.update(item)
            elif isinstance(item, str):
                hasher.update(item.encode("utf-8"))
            elif hasattr(item, "read"):
                # Handle Streamlit uploaded file stream
                content = item.read()
                item.seek(0)
                hasher.update(content)
        return hasher.hexdigest()

    def get_cache_path(self, doc_hash: str) -> str:
        return os.path.join(self.cache_dir, f"index_{doc_hash}.pkl")

    def is_cached(self, doc_hash: str) -> bool:
        """Checks if pre-computed FAISS index file exists on disk."""
        return os.path.exists(self.get_cache_path(doc_hash))

    def save_cache(self, doc_hash: str, vector_store, chunks: list, pipeline_stats: dict):
        """
        Saves the FAISS index, metadata chunks, and processing statistics to disk.
        """
        cache_file = self.get_cache_path(doc_hash)
        payload = {
            "faiss_index": vector_store.index,
            "metadata_store": vector_store.metadata_store,
            "dimension": vector_store.dimension,
            "chunks": chunks,
            "stats": pipeline_stats
        }
        with open(cache_file, "wb") as f:
            pickle.dump(payload, f)

    def load_cache(self, doc_hash: str) -> Optional[Dict[str, Any]]:
        """
        Loads pre-computed vector index payload from disk cache.
        """
        cache_file = self.get_cache_path(doc_hash)
        if not os.path.exists(cache_file):
            return None

        try:
            with open(cache_file, "rb") as f:
                data = pickle.load(f)
            return data
        except Exception as e:
            print(f"[Cache Warning] Failed to load cache file: {e}")
            return None
