"""
Chat Engine Module
====================================================
TEACHING MOMENT: Difference Between Normal Chatbot & RAG
----------------------------------------------------
1. Normal Chatbot (Direct LLM):
   User Question ──► LLM Pre-trained Weights ──► Output
   - Prone to hallucinating facts.
   - Zero awareness of your personal files or recent company documents.

2. RAG Chatbot (Go Read-less):
   User Question ──► Vector Similarity Search ──► Top Chunks ──► Context Injection ──► LLM ──► Grounded Output
   - Answers are backed by source documents.
   - Includes developer mode debug insights and citations.
"""

from google import genai
from typing import Dict, Any, List
from utils.prompt import RAGPromptBuilder

class ChatEngine:
    def __init__(self, api_key: str = None, model_name: str = "gemini-3.6-flash"):
        self.api_key = api_key
        self.model_name = model_name
        self.client = None

        if api_key:
            try:
                self.client = genai.Client(api_key=api_key)
            except Exception as e:
                print(f"[Warning] Failed to initialize Gemini Chat Client: {e}")

    def generate_response(
        self,
        query: str,
        retrieved_chunks: List[Dict[str, Any]],
        conversation_history: List[Dict[str, str]] = None
    ) -> Dict[str, Any]:
        """
        Executes Context Injection and calls Gemini model to generate a grounded response.
        """
        prompt = RAGPromptBuilder.build_prompt(query, retrieved_chunks, conversation_history)

        answer_text = ""
        if self.client:
            try:
                response = self.client.models.generate_content(
                    model=self.model_name,
                    contents=prompt
                )
                answer_text = response.text if hasattr(response, "text") else str(response)
            except Exception as e:
                answer_text = f"⚠️ Gemini API Error: {str(e)}\n\n(Showing retrieved chunks in Developer Mode)."
        else:
            # Demonstration mode if API key is not supplied
            answer_text = (
                "💡 **Demonstration Mode**: Here is a synthesis based on your retrieved chunks:\n\n"
                + "\n\n".join([f"• From **{c['source']}** (Page {c.get('page', 1)}): {c['text'][:180]}..." for c in retrieved_chunks])
            )

        # Collect source references
        sources = []
        for chunk in retrieved_chunks:
            sources.append({
                "source": chunk.get("source", "Unknown"),
                "page": chunk.get("page", 1),
                "similarity": chunk.get("similarity_score", 0.0)
            })

        return {
            "answer": answer_text,
            "prompt_used": prompt,
            "retrieved_chunks": retrieved_chunks,
            "sources": sources
        }
