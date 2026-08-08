import React from 'react';
import { TextChunk } from '../types';
import { Search, FileText, Sparkles, Hash } from 'lucide-react';

interface RetrievedChunksProps {
  chunks: TextChunk[];
}

export const RetrievedChunks: React.FC<RetrievedChunksProps> = ({ chunks }) => {
  if (!chunks || chunks.length === 0) return null;

  return (
    <div id="retrieved-chunks-section" className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-indigo-400" />
            <span>Top 3 Retrieved Document Chunks</span>
          </h3>
          <p className="text-xs text-slate-400">
            These are the most semantically relevant text chunks retrieved from FAISS cosine similarity search.
          </p>
        </div>
        <span className="px-3 py-1 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full flex items-center gap-1.5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          Cosine Similarity Top-3
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {chunks.map((chunk, idx) => {
          const scorePercent = ((chunk.similarity_score || 0) * 100).toFixed(1);
          return (
            <div
              key={idx}
              className="bg-black/30 backdrop-blur-md border border-white/10 hover:border-indigo-500/40 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center gap-1 uppercase">
                    <Hash className="w-3 h-3" />
                    <span>Chunk #{chunk.chunk_id || idx + 1}</span>
                  </span>

                  <span className="text-emerald-400 font-mono text-xs font-semibold">
                    {scorePercent}% match
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-light bg-black/40 p-3 rounded-lg border border-white/5 font-sans">
                  "{chunk.text}"
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5 truncate max-w-[140px]" title={chunk.source}>
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="truncate">{chunk.source}</span>
                </span>
                <span className="text-slate-400">Page {chunk.page || 1}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
