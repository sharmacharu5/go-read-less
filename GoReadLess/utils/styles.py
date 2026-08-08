"""
Dark Glassmorphism Styles for Streamlit
====================================================
TEACHING MOMENT: UI Aesthetics & Glassmorphism Design
----------------------------------------------------
Glassmorphism uses subtle semi-transparent dark backgrounds, blurred backdrop 
filters, thin border strokes, and vibrant accents to create depth and modern polish.
"""

GLASSMORPHISM_CSS = """
<style>
/* Global Dark Background */
.stApp {
    background: radial-gradient(circle at 50% 10%, #0f172a 0%, #020617 100%);
    color: #f8fafc;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
}

/* Glassmorphism Card Container */
.glass-card {
    background: rgba(15, 23, 42, 0.65);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 16px;
    padding: 24px;
    margin-bottom: 20px;
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}

/* Pipeline Step Badge */
.pipeline-step {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(30, 41, 59, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 10px;
    padding: 12px 18px;
    margin-bottom: 8px;
}

.step-success {
    color: #34d399;
    font-weight: 600;
}

/* Code Snippet / Embedding Float Array Display */
.vector-badge {
    background: rgba(14, 165, 233, 0.15);
    color: #38bdf8;
    border: 1px solid rgba(56, 189, 248, 0.3);
    border-radius: 6px;
    padding: 2px 8px;
    font-family: monospace;
    font-size: 0.85rem;
}

/* Friendly Error Card */
.error-card {
    background: rgba(239, 68, 68, 0.12);
    border: 1px solid rgba(239, 68, 68, 0.3);
    border-radius: 12px;
    padding: 16px;
    color: #fca5a5;
    margin-top: 10px;
}
</style>
"""
