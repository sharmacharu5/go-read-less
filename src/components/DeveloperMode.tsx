import React, { useState } from 'react';
import { DebugData } from '../types';
import { Terminal, ChevronDown, ChevronUp, Code, Database, Layers, CheckCircle2 } from 'lucide-react';

interface DeveloperModeProps {
  debugData: DebugData | null;
}

export const DeveloperMode: React.FC<DeveloperModeProps> = ({ debugData }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!debugData) return null;

  return (
    <div id="developer-mode-section" className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden transition-all">
      <button
        id="btn-toggle-dev-mode"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between text-left bg-black/30 hover:bg-black/50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-indigo-300">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>Developer Mode (RAG Debug Panel)</span>
              <span className="px-2.5 py-0.5 text-[10px] bg-indigo-500/20 text-indigo-300 rounded-full font-mono border border-indigo-500/30">
                Educational Telemetry
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Inspect raw Gemini prompts, retrieved vector scores, FAISS statistics, and document metadata.
            </p>
          </div>
        </div>

        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-slate-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400" />
        )}
      </button>

      {isOpen && (
        <div className="p-6 border-t border-white/10 space-y-6 bg-black/40 backdrop-blur-md">
          {/* 1. Complete Prompt Sent to Gemini */}
          <div>
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Code className="w-4 h-4 text-indigo-400" />
              <span>1. Complete Grounded Prompt Sent to Gemini</span>
            </h4>
            <div className="bg-black/50 border border-white/10 rounded-xl p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-60 custom-scrollbar whitespace-pre-wrap">
              {debugData.prompt || 'No question submitted yet.'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 2. Retrieved Chunks JSON */}
            <div>
              <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>2. Retrieved Chunks Data</span>
              </h4>
              <pre className="bg-black/50 border border-white/10 rounded-xl p-3 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-48 custom-scrollbar">
                {JSON.stringify(debugData.retrievedChunks, null, 2)}
              </pre>
            </div>

            {/* 3. Similarity Scores */}
            <div>
              <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                <span>3. Cosine Similarity Scores</span>
              </h4>
              <div className="bg-black/50 border border-white/10 rounded-xl p-3 space-y-2 text-xs font-mono">
                {debugData.similarityScores.map((score, i) => (
                  <div key={i} className="flex justify-between items-center text-slate-300 border-b border-white/5 pb-1">
                    <span>Chunk #{i + 1}:</span>
                    <span className="text-emerald-400 font-bold">{(score * 100).toFixed(2)}% ({score.toFixed(4)})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 4. Embedding Information */}
            <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 text-xs space-y-1 backdrop-blur-md">
              <span className="text-slate-400 font-semibold">4. Embedding Information</span>
              <div className="text-slate-200">Model: <code className="text-indigo-300">{debugData.embeddingModel}</code></div>
              <div className="text-slate-200">Dimension: <code className="text-purple-300">{debugData.embeddingDim}</code></div>
            </div>

            {/* 5. Number of Vectors */}
            <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 text-xs space-y-1 backdrop-blur-md">
              <span className="text-slate-400 font-semibold">5. Vector Database Stats</span>
              <div className="text-slate-200">FAISS Index Total: <code className="text-emerald-400 font-bold">{debugData.vectorCount} vectors</code></div>
              <div className="text-slate-200">Distance Metric: <code className="text-slate-300">Cosine Similarity (Normalized L2)</code></div>
            </div>

            {/* 6. Chunk Statistics */}
            <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 text-xs space-y-1 backdrop-blur-md">
              <span className="text-slate-400 font-semibold">6. Chunk Statistics</span>
              <div className="text-slate-200">Total Chunks: <code className="text-indigo-300">{debugData.totalChunks}</code></div>
              <div className="text-slate-200">Avg Chunk Length: <code className="text-slate-300">{debugData.avgChunkLen} chars</code></div>
            </div>
          </div>

          {/* 7. Retrieved Document Metadata */}
          <div>
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-indigo-400" />
              <span>7. Document Metadata & Source Mapping</span>
            </h4>
            <pre className="bg-black/50 border border-white/10 rounded-xl p-3 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-36 custom-scrollbar">
              {JSON.stringify(debugData.metadata, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
