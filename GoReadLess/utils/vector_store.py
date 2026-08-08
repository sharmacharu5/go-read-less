"""
Vector Store Module (FAISS Integration)
====================================================
TEACHING MOMENT: Vector Databases & Similarity Search
----------------------------------------------------
1. What is a Vector Database?
   A vector database indexes high-dimensional vectors for ultra-fast nearest-neighbor search.

2. Why FAISS (Facebook AI Similarity Search)?
   - Traditional databases (SQL) index structured strings and numbers with B-Trees.
   - FAISS is a library optimized for searching millions of dense vectors in milliseconds!
   - It performs mathematical vector space calculations to find vectors closest to a query vector.

3. Why Cosine Similarity / Dot Product?
   - Cosine Similarity measures the cosine of the angle between two vectors.
   - Angle close to 0° (Cosine = 1.0) means identical semantic direction.
   - Angle of 90° (Cosine = 0.0) means completely unrelated.
   - We normalize embeddings to unit length (L2 normalization) so Inner Product equals Cosine Similarity!
"""

import numpy as np
import faiss
from typing import List, Dict, Any, Tuple

class FAISSVectorStore:
    def __init__(self, dimension: int):
        """
        Initializes an in-memory FAISS Index.
        We use IndexFlatIP (Inner Product) on L2-normalized vectors for Cosine Similarity.
        """
        self.dimension = dimension
        # IndexFlatIP computes exact inner product (Cosine Similarity when normalized)
        self.index = faiss.IndexFlatIP(dimension)
        self.metadata_store: List[Dict[str, Any]] = []

    def normalize_vectors(self, vectors: List[List[float]]) -> np.ndarray:
        """
        TEACHING MOMENT: L2 Vector Normalization
        ------------------------------------------
        Normalizing a vector scales its magnitude (length) to exactly 1.0 without altering 
        its direction. When vectors are L2-normalized, Inner Product distance equals Cosine Similarity!
        """
        np_vectors = np.array(vectors, dtype=np.float32)
        faiss.normalize_L2(np_vectors)
        return np_vectors

    def add_documents(self, chunks: List[Dict[str, Any]], embeddings: List[List[float]]):
        """
        Adds text chunks and their corresponding embeddings into the FAISS index.
        """
        if not chunks or not embeddings:
            return

        np_vectors = self.normalize_vectors(embeddings)
        self.index.add(np_vectors)
        self.metadata_store.extend(chunks)

    def similarity_search(self, query_embedding: List[float], top_k: int = 3) -> List[Dict[str, Any]]:
        """
        TEACHING MOMENT: Nearest Neighbor Retrieval
        ---------------------------------------------
        1. Query string is converted to a vector embedding.
        2. Vector is normalized and passed to `faiss.search()`.
        3. FAISS returns the Top K indices and similarity score matrix.
        4. Scores are converted into percentages and mapped to chunk metadata.
        """
        if self.index.ntotal == 0:
            return []

        query_vector = np.array([query_embedding], dtype=np.float32)
        faiss.normalize_L2(query_vector)

        # Execute FAISS search
        scores, indices = self.index.search(query_vector, min(top_k, self.index.ntotal))

        results = []
        for rank, (score, idx) in enumerate(zip(scores[0], indices[0]), start=1):
            if idx != -1 and idx < len(self.metadata_store):
                item = dict(self.metadata_store[idx])
                # Similarity score scaled (0.0 to 1.0 -> converted to float)
                item["similarity_score"] = float(max(0.0, score))
                item["rank"] = rank
                results.append(item)

        return results

    def count(self) -> int:
        """Returns total number of vectors indexed in FAISS."""
        return self.index.ntotal
