import React from 'react';
import { PipelineStats } from '../types';
import { CheckCircle2, Cpu, Hash, Layers, Database, Sparkles, Binary } from 'lucide-react';

interface EducationalPipelineProps {
  stats: PipelineStats;
}

export const EducationalPipeline: React.FC<EducationalPipelineProps> = ({ stats }) => {
  const sampleValues = (stats?.sample_embedding || []).slice(0, 10);

  return (
    <div id="educational-pipeline" className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            <span>Educational RAG Processing Pipeline</span>
          </h3>
          <p className="text-xs text-slate-400">
            Step-by-step breakdown of document extraction, text splitting, vector embedding, and FAISS indexing.
          </p>
        </div>
        <span className="px-3 py-1 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full shadow-sm">
          7 Steps Complete
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* Step 1 */}
        <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 relative overflow-hidden backdrop-blur-md">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Step 1</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <h4 className="text-xs font-semibold text-slate-200">Loading Files</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Raw file streams (PDF/TXT/DOCX) read into server buffer.</p>
        </div>

        {/* Step 2 */}
        <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 relative overflow-hidden backdrop-blur-md">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Step 2</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <h4 className="text-xs font-semibold text-slate-200">Extracting Text</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Parsed paragraphs & page metadata extracted cleanly.</p>
        </div>

        {/* Step 3 */}
        <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 relative overflow-hidden backdrop-blur-md">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Step 3</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <h4 className="text-xs font-semibold text-slate-200">Cleaning Text</h4>
          <p className="text-[11px] text-slate-400 mt-0.5">Removed structural artifacts, line wraps, & duplicate spaces.</p>
        </div>

        {/* Step 4 */}
        <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 relative overflow-hidden col-span-1 md:col-span-2 lg:col-span-1 backdrop-blur-md">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Step 4</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <h4 className="text-xs font-semibold text-slate-200">Splitting into Chunks</h4>
          <div className="mt-2 space-y-1 text-[11px]">
            <div className="flex justify-between text-slate-300">
              <span className="text-slate-400">Chunk Size:</span>
              <span className="font-mono text-indigo-300 font-semibold">{stats.chunk_size} chars</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span className="text-slate-400">Chunk Overlap:</span>
              <span className="font-mono text-purple-300 font-semibold">{stats.chunk_overlap} chars</span>
            </div>
            <div className="flex justify-between text-slate-300 font-semibold border-t border-white/10 pt-1">
              <span>Total Chunks:</span>
              <span className="text-emerald-400 font-bold">{stats.total_chunks}</span>
            </div>
          </div>
        </div>

        {/* Step 5 */}
        <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 relative overflow-hidden col-span-1 md:col-span-2 lg:col-span-2 backdrop-blur-md">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1">
              <Binary className="w-3.5 h-3.5" />
              <span>Step 5: Generating Embeddings</span>
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] mb-2">
            <div>
              <span className="text-slate-400">Embedding Model:</span>
              <div className="font-semibold text-indigo-300 font-mono truncate">{stats.embedding_model}</div>
            </div>
            <div>
              <span className="text-slate-400">Embedding Dimension:</span>
              <div className="font-semibold text-purple-300 font-mono">{stats.embedding_dim} float values</div>
            </div>
          </div>

          <div className="bg-black/60 p-2 rounded-lg border border-white/10 text-[10px] font-mono text-slate-300 overflow-x-auto">
            <span className="text-slate-500">Sample Embedding (First 10 values): </span>
            <span className="text-indigo-300">
              [{sampleValues.map((v) => v.toFixed(4)).join(', ')}...]
            </span>
          </div>
        </div>

        {/* Step 6 */}
        <div className="bg-black/40 border border-white/10 rounded-xl p-3.5 relative overflow-hidden backdrop-blur-md">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Step 6</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <h4 className="text-xs font-semibold text-slate-200">Building FAISS Index</h4>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-slate-400">Indexed Vectors:</span>
            <span className="font-bold text-emerald-400 font-mono text-sm">{stats.vector_count} vectors</span>
          </div>
        </div>

        {/* Step 7 */}
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3.5 relative overflow-hidden col-span-1 md:col-span-2 lg:col-span-2 flex items-center justify-between backdrop-blur-md">
          <div>
            <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Step 7: Ready to Chat</span>
            </div>
            <p className="text-xs text-emerald-200/90 mt-0.5">
              FAISS vector index built and loaded. You can now ask any question grounded in your document!
            </p>
          </div>
          <span className="text-xl">🚀</span>
        </div>
      </div>
    </div>
  );
};
