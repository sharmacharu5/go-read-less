"""
Text Splitter Module
====================================================
TEACHING MOMENT: Why Chunking and Overlap Matter
----------------------------------------------------
1. Why Chunking?
   - Large Language Models (LLMs) have finite context windows.
   - Sending an entire 200-page book is slow, expensive, and dilutes attention.
   - Vector search works best on concise, focused pieces of information (100-500 words).

2. Why Overlap?
   - Imagine a sentence split in half: 
     Chunk A: "The revenue for fiscal year 2024 reached"
     Chunk B: "$50 million, representing a 20% increase."
   - Neither chunk alone captures the complete thought!
   - Overlap ensures neighboring chunks share boundary text so context is never severed.
"""

from typing import List, Dict, Any
from langchain_text_splitters import RecursiveCharacterTextSplitter

class CustomTextSplitter:
    def __init__(self, chunk_size: int = 500, chunk_overlap: int = 100):
        """
        TEACHING MOMENT: RecursiveCharacterTextSplitter
        ----------------------------------------------------
        LangChain's RecursiveCharacterTextSplitter splits text recursively using a list of 
        separators in order: ["\n\n", "\n", " ", ""].
        
        It attempts to keep paragraphs together first, then sentences, then words, 
        ensuring chunks are as semantically coherent as possible.
        """
        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap
        self.splitter = RecursiveCharacterTextSplitter(
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
            length_function=len,
            separators=["\n\n", "\n", ". ", " ", ""]
        )

    def split_documents(self, documents: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Takes raw parsed documents and splits them into smaller text chunks,
        preserving source filename and page numbers in metadata.
        """
        chunks = []
        chunk_counter = 1

        for doc in documents:
            text = doc["text"]
            source = doc["source"]
            page = doc.get("page", 1)

            # Split text using LangChain's recursive splitter
            raw_chunks = self.splitter.split_text(text)

            for chunk_text in raw_chunks:
                chunks.append({
                    "chunk_id": chunk_counter,
                    "text": chunk_text,
                    "source": source,
                    "page": page,
                    "char_count": len(chunk_text)
                })
                chunk_counter += 1

        return chunks
