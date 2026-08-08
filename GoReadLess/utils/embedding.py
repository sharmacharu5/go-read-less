"""
Embedding Engine Module
====================================================
TEACHING MOMENT: What Are Embeddings?
----------------------------------------------------
1. Definition:
   An embedding is a mathematical vector (a list of floating-point numbers, e.g., [0.024, -0.412, ...])
   that represents the semantic meaning of a piece of text.

2. How Vector Space Works:
   - Texts with similar meanings (e.g., "king" and "monarch", or "dog" and "puppy") 
     are mapped to points close to each other in high-dimensional space.
   - Texts with unrelated meanings (e.g., "quantum mechanics" and "apple pie") 
     are far apart.

3. Why Embeddings in RAG?
   - Instead of matching exact keywords (which fails when users use synonyms),
     RAG matches semantic meaning! Searching for "how to fix a flat tire" will 
     retrieve chunks talking about "repairing a punctured wheel" because their vectors are close!
"""

import numpy as np
from typing import List
from google import genai
from sentence_transformers import SentenceTransformer

class GeminiEmbeddingManager:
    def __init__(self, api_key: str = None, model_name: str = "models/embedding-001"):
        """
        Initializes Google Gemini Embedding client or HuggingFace fallback embedding model.
        """
        self.api_key = api_key
        self.model_name = model_name
        self.client = None
        self.fallback_model = None
        self.embedding_dim = 768  # Standard dimension

        if api_key:
            try:
                # Initialize modern @google/genai SDK client
                self.client = genai.Client(api_key=api_key)
            except Exception as e:
                print(f"[Warning] Failed to initialize Gemini API Client: {e}. Falling back to HuggingFace.")
        
        if not self.client:
            # Fallback to free open-source HuggingFace model (all-MiniLM-L6-v2)
            self.fallback_model = SentenceTransformer("all-MiniLM-L6-v2")
            self.embedding_dim = 384
            self.model_name = "HuggingFace (all-MiniLM-L6-v2)"

    def embed_texts(self, texts: List[str]) -> List[List[float]]:
        """
        Converts a list of text strings into a list of vector embeddings.
        """
        if not texts:
            return []

        embeddings = []

        if self.client:
            try:
                # Use Gemini Embeddings API
                for text in texts:
                    response = self.client.models.embed_content(
                        model=self.model_name,
                        contents=text
                    )
                    # Extract values array from response embedding
                    vec = response.embedding.values
                    embeddings.append(vec)
                return embeddings
            except Exception as e:
                print(f"[Embedding Error] Gemini API failed: {e}. Switching to HuggingFace fallback.")

        # Fallback to local HuggingFace embedding
        if not self.fallback_model:
            self.fallback_model = SentenceTransformer("all-MiniLM-L6-v2")
            self.model_name = "HuggingFace (all-MiniLM-L6-v2)"
            self.embedding_dim = 384

        encoded = self.fallback_model.encode(texts, show_progress_bar=False)
        return encoded.tolist()

    def embed_query(self, query: str) -> List[float]:
        """
        Embeds a single question/query string.
        """
        results = self.embed_texts([query])
        return results[0] if results else []
