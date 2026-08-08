"""
Prompt Template Module
====================================================
TEACHING MOMENT: Prompt Engineering & Context Injection
----------------------------------------------------
1. What is Context Injection?
   Instead of asking the LLM to answer from its general memory, we explicitly inject the 
   retrieved top-scoring document chunks directly into the prompt!

2. Why Prompt Engineering in RAG?
   - Instructs the LLM to act as a grounded reading assistant.
   - Constrains the LLM to answer ONLY using the provided text context.
   - Prevents hallucinations by asking it to explicitly admit when information is missing.
   - Requests source page citations so answers are verifiable.
"""

class RAGPromptBuilder:
    SYSTEM_INSTRUCTION = """You are Go Read-less, an expert AI reading assistant.
Your job is to answer the user's question accurately using ONLY the provided document context below.

CRITICAL GROUNDING RULES:
1. Base your answer strictly on the provided retrieved text chunks.
2. Do NOT use external knowledge or invent facts not present in the context.
3. If the answer cannot be found in the provided context, state clearly: "I could not find the answer to your question in the uploaded documents."
4. Include source citations in your answer when referencing specific facts (e.g., [Source: document.pdf, Page 2]).
5. Keep explanations clear, structured, and easy to read.
"""

    @staticmethod
    def build_prompt(query: str, retrieved_chunks: list, conversation_history: list = None) -> str:
        """
        Assembles context chunks, chat history, and question into a unified prompt string.
        """
        context_blocks = []
        for idx, chunk in enumerate(retrieved_chunks, start=1):
            source = chunk.get("source", "Unknown Document")
            page = chunk.get("page", 1)
            score = chunk.get("similarity_score", 0.0)
            text = chunk.get("text", "")
            context_blocks.append(
                f"--- CHUNK #{idx} (Source: {source}, Page: {page}, Similarity: {score:.2%}) ---\n{text}\n"
            )

        context_str = "\n".join(context_blocks) if context_blocks else "No relevant document chunks found."

        history_str = ""
        if conversation_history:
            history_lines = []
            for msg in conversation_history[-4:]: # Keep recent conversation context
                role = "User" if msg["role"] == "user" else "Assistant"
                history_lines.append(f"{role}: {msg['content']}")
            history_str = "\nRecent Conversation History:\n" + "\n".join(history_lines) + "\n"

        full_prompt = f"""{RAGPromptBuilder.SYSTEM_INSTRUCTION}

{history_str}
DOCUMENT CONTEXT:
====================================================
{context_str}
====================================================

USER QUESTION:
{query}

ANSWER (Grounded strictly in the context above):"""

        return full_prompt
