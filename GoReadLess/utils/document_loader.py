"""
Document Loader Module
====================================================
TEACHING MOMENT: Document Parsing & Text Extraction
----------------------------------------------------
Before a RAG model can reason over files, we must extract raw textual content from 
unstructured formats like PDF, DOCX, and TXT.

Key challenges in parsing:
- PDFs contain visual layout elements, fonts, and page breaks.
- Word files (.docx) store text inside XML structural tags.
- TXT files require proper character encoding (e.g. UTF-8).

This module handles multi-format file extraction and tracks metadata like page numbers 
so users can pinpoint exact sources.
"""

import os
from typing import List, Dict, Any
from pypdf import PdfReader
import docx

class DocumentLoader:
    @staticmethod
    def load_file(file_path_or_bytes, filename: str) -> List[Dict[str, Any]]:
        """
        Parses uploaded file (PDF, TXT, DOCX) and returns a list of page objects:
        [
            {"text": "Extracted page content...", "source": "filename.pdf", "page": 1},
            ...
        ]
        """
        ext = filename.split(".")[-1].lower()
        documents = []

        try:
            if ext == "pdf":
                # PDF Extraction using PyPDF
                # We iterate through pages to capture page-level metadata.
                reader = PdfReader(file_path_or_bytes)
                for page_num, page in enumerate(reader.pages, start=1):
                    text = page.extract_text() or ""
                    if text.strip():
                        documents.append({
                            "text": text,
                            "source": filename,
                            "page": page_num
                        })

            elif ext == "docx":
                # DOCX Extraction using python-docx
                # Paragraphs are read sequentially.
                doc = docx.Document(file_path_or_bytes)
                full_text = "\n".join([p.text for p in doc.paragraphs if p.text.strip()])
                documents.append({
                    "text": full_text,
                    "source": filename,
                    "page": 1
                })

            elif ext == "txt":
                # TXT Extraction
                if isinstance(file_path_or_bytes, bytes):
                    content = file_path_or_bytes.decode("utf-8", errors="ignore")
                elif hasattr(file_path_or_bytes, "read"):
                    content = file_path_or_bytes.read().decode("utf-8", errors="ignore")
                else:
                    with open(file_path_or_bytes, "r", encoding="utf-8", errors="ignore") as f:
                        content = f.read()

                documents.append({
                    "text": content,
                    "source": filename,
                    "page": 1
                })
            else:
                raise ValueError(f"Unsupported file extension: .{ext}")

        except Exception as e:
            raise RuntimeError(f"Error reading file '{filename}': {str(e)}")

        return documents

    @staticmethod
    def clean_text(text: str) -> str:
        """
        TEACHING MOMENT: Cleaning Text
        ----------------------------------
        Raw text from PDFs often contains weird artifacts like duplicate newlines,
        extra spacing, or control characters. Cleaning normalizes spaces so vector 
        embeddings capture true semantic meaning instead of whitespace patterns.
        """
        lines = text.split("\n")
        cleaned_lines = [line.strip() for line in lines if line.strip()]
        return " ".join(cleaned_lines)
