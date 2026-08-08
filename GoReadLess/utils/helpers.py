"""
Helper Utilities & Friendly Error Explanations
====================================================
TEACHING MOMENT: User-Centric Error Handling
----------------------------------------------------
In production AI engineering, exposing unhandled tracebacks (e.g., `KeyError` or 
`ConnectionError`) confuses non-technical users.

This helper formats errors into clear explanations detailing:
1. What went wrong.
2. Why it happened.
3. Actionable steps to fix it.
"""

from typing import Dict, Any

class FriendlyErrorHandler:
    ERROR_MAPPING = {
        "INVALID_API_KEY": {
            "title": "Invalid or Missing Gemini API Key",
            "why": "The Gemini API key provided is invalid, expired, or missing from your environment variables.",
            "fix": "Check your .env file or enter a valid API key in the sidebar settings. You can obtain a key for free at https://aistudio.google.com/"
        },
        "UNSUPPORTED_FILE": {
            "title": "Unsupported File Format",
            "why": "You uploaded a file extension that Go Read-less cannot process.",
            "fix": "Please upload documents formatted as PDF (.pdf), Plain Text (.txt), or Word (.docx)."
        },
        "CORRUPTED_PDF": {
            "title": "Corrupted or Encrypted PDF",
            "why": "The PDF file is password-protected or corrupted, preventing text extraction.",
            "fix": "Remove password protection or save a fresh copy of the PDF before uploading."
        },
        "INTERNET_ISSUE": {
            "title": "Network Connection Failure",
            "why": "Unable to connect to Google Cloud AI services or HuggingFace model hubs.",
            "fix": "Check your local internet connection, firewall settings, or proxy configurations."
        },
        "EMBEDDING_FAILURE": {
            "title": "Embedding Model Exception",
            "why": "An unexpected error occurred while converting text chunks into vector embeddings.",
            "fix": "Ensure your text does not contain invalid binary characters, or switch to the HuggingFace fallback embedding model."
        },
        "DOCUMENT_TOO_LARGE": {
            "title": "Document Size Exceeded",
            "why": "The uploaded file exceeds the memory limit for client processing.",
            "fix": "Split your document into smaller sections under 20MB."
        }
    }

    @staticmethod
    def format_error(error_code: str, custom_details: str = "") -> Dict[str, str]:
        info = FriendlyErrorHandler.ERROR_MAPPING.get(error_code, {
            "title": "Processing Error",
            "why": "An unexpected runtime error occurred during RAG processing.",
            "fix": "Please try re-uploading the file or checking your inputs."
        })
        return {
            "title": info["title"],
            "why": f"{info['why']} {custom_details}".strip(),
            "fix": info["fix"]
        }
