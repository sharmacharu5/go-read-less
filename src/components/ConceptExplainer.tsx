import React from 'react';
import { X, BookOpen, Layers, Binary, Database, Target, Cpu, MessageSquare } from 'lucide-react';

interface ConceptExplainerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConceptExplainer: React.FC<ConceptExplainerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#08080c]/90 border border-white/10 backdrop-blur-2xl rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-indigo-300">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">RAG Engineering Masterclass</h2>
              <p className="text-xs text-slate-400">Core Concepts & Architecture Principles Explained</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-300 custom-scrollbar">
          {/* Concept 1 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
            <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>1. Why Chunking & Why Overlap?</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              <strong className="text-white font-medium">Chunking:</strong> LLMs have context limits and perform best when focused on compact paragraphs (e.g. 500 characters) rather than entire 100-page manuals.
              <br />
              <strong className="text-white font-medium">Overlap:</strong> If a sentence is split midway across a chunk boundary, critical meaning is severed. Overlapping (e.g. 100 characters) preserves boundary context between neighboring chunks.
            </p>
          </div>

          {/* Concept 2 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
            <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2">
              <Binary className="w-4 h-4 text-indigo-400" />
              <span>2. What Are Vector Embeddings?</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              An embedding converts text into a mathematical vector (a list of numbers like <code className="text-indigo-300 font-mono">[0.024, -0.412, ...]</code>). Texts with similar semantic meaning end up near each other in high-dimensional vector space, allowing searches by <em>meaning</em> rather than exact word matches.
            </p>
          </div>

          {/* Concept 3 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
            <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <span>3. Why Vector Databases & FAISS?</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              <strong className="text-white font-medium">Vector Database:</strong> Traditional SQL databases index text with B-Trees. Vector stores index multi-dimensional float arrays for nearest-neighbor calculation.
              <br />
              <strong className="text-white font-medium">FAISS:</strong> Facebook AI Similarity Search searches millions of vectors in milliseconds using optimized matrix dot-products.
            </p>
          </div>

          {/* Concept 4 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
            <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2">
              <Target className="w-4 h-4 text-amber-400" />
              <span>4. Why Cosine Similarity?</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Cosine similarity measures the angle between two vectors. An angle near 0° (Cosine = 1.0) indicates identical semantic direction, while 90° (Cosine = 0.0) means completely unrelated text.
            </p>
          </div>

          {/* Concept 5 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
            <h3 className="text-sm font-bold text-purple-400 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-purple-400" />
              <span>5. Context Injection & Prompt Engineering</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Instead of relying on the LLM's static training memory, RAG retrieves the Top 3 relevant chunks and <em>pastes them directly into the prompt template</em>, ordering Gemini to answer <strong className="text-white font-medium">ONLY</strong> using the provided text.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-black/40 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-indigo-500/20 cursor-pointer"
          >
            Got it, Let's Build!
          </button>
        </div>
      </div>
    </div>
  );
};
