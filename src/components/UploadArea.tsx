import React, { useRef, useState } from 'react';
import { UploadCloud, CheckCircle, Sparkles, RefreshCw } from 'lucide-react';

interface UploadAreaProps {
  files?: File[];
  setFiles?: React.Dispatch<React.SetStateAction<File[]>>;
  isProcessing?: boolean;
  processingStep?: string;
  onUpload?: (files: File[]) => void;
  onProcess?: () => void;
  onLoadSample?: () => void;
  isCachedHit?: boolean;
}

export const UploadArea: React.FC<UploadAreaProps> = ({
  files: propFiles,
  setFiles: propSetFiles,
  isProcessing = false,
  processingStep = 'Processing...',
  onUpload,
  onProcess,
  onLoadSample,
  isCachedHit,
}) => {
  const [internalFiles, setInternalFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeFiles = propFiles ?? internalFiles;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selected = Array.from(e.target.files);
      if (propSetFiles) {
        propSetFiles((prev: File[]) => [...prev, ...selected]);
      } else {
        setInternalFiles((prev: File[]) => [...prev, ...selected]);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const dropped = Array.from(e.dataTransfer.files).filter((file: File) => {
        const ext = file.name.split('.').pop()?.toLowerCase();
        return ext === 'pdf' || ext === 'txt' || ext === 'docx';
      });
      if (dropped.length > 0) {
        if (propSetFiles) {
          propSetFiles((prev: File[]) => [...prev, ...dropped]);
        } else {
          setInternalFiles((prev: File[]) => [...prev, ...dropped]);
        }
      }
    }
  };

  const removeFile = (index: number) => {
    if (propSetFiles) {
      propSetFiles((prev: File[]) => prev.filter((_, i) => i !== index));
    } else {
      setInternalFiles((prev: File[]) => prev.filter((_, i) => i !== index));
    }
  };

  const clearFiles = () => {
    if (propSetFiles) {
      propSetFiles([]);
    } else {
      setInternalFiles([]);
    }
  };

  const handleTriggerProcess = () => {
    if (onUpload) {
      onUpload(activeFiles);
    } else if (onProcess) {
      onProcess();
    }
  };

  const handleTriggerSample = () => {
    if (onLoadSample) {
      onLoadSample();
    } else if (onUpload) {
      // Create a sample file
      const sampleText = `GoReadLess RAG Architecture Overview
GoReadLess is an enterprise-grade Retrieval-Augmented Generation (RAG) platform.
It processes large PDF, DOCX, and TXT documents by chunking text into 500-character windows with 100-character overlaps.
Each chunk is embedded into a 768-dimensional vector space using Google Gemini Embeddings (text-embedding-004) and indexed using FAISS (Facebook AI Similarity Search).
When users ask questions, GoReadLess executes a cosine similarity search, reranks candidate chunks, and injects verified source evidence into Gemini's context window.
This guarantees zero hallucinations, grounded answers, and high resolution rates (>90%).`;

      const sampleFile = new File([sampleText], "GoReadLess_RAG_Architecture_Doc.txt", { type: "text/plain" });
      onUpload([sampleFile]);
    }
  };

  return (
    <div id="upload-card" className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      {/* Background Accent glow */}
      <div className="absolute -top-20 -right-20 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <UploadCloud className="w-5 h-5 text-indigo-400" />
            <span>Document Processing Engine</span>
          </h2>
          <p className="text-xs text-slate-400">
            Upload PDF, TXT, or DOCX documents to chunk, embed, and index into FAISS.
          </p>
        </div>

        <button
          id="btn-load-sample"
          onClick={handleTriggerSample}
          disabled={isProcessing}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-indigo-300 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 transition-all cursor-pointer disabled:opacity-50 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Try Sample AI Document</span>
        </button>
      </div>

      {/* Drag & Drop Target */}
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-white/10 hover:border-indigo-500/50 rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 bg-white/5 hover:bg-white/10 group backdrop-blur-md"
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.txt,.docx"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:text-indigo-300 group-hover:scale-105 transition-all shadow-inner">
          <UploadCloud className="w-7 h-7" />
        </div>

        <h3 className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
          Drag & Drop Files Here <span className="text-slate-500">OR</span> Browse Files
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Supports: <span className="text-slate-300 font-medium">PDF</span>,{' '}
          <span className="text-slate-300 font-medium">TXT</span>,{' '}
          <span className="text-slate-300 font-medium">DOCX</span> (Multiple files supported)
        </p>
      </div>

      {/* Selected Files List */}
      {activeFiles.length > 0 && (
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Selected Files ({activeFiles.length})</span>
            <button
              onClick={clearFiles}
              className="text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
            >
              Clear all
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {activeFiles.map((file, idx) => {
              const ext = file.name.split('.').pop()?.toUpperCase() || 'FILE';
              return (
                <div
                  key={idx}
                  className="flex items-center justify-between bg-black/40 border border-white/10 rounded-xl p-2.5 text-xs text-slate-200 shadow-sm"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <div className="p-1.5 bg-indigo-500/20 border border-indigo-500/30 rounded text-indigo-300 font-mono text-[10px] font-bold">
                      {ext}
                    </div>
                    <span className="truncate max-w-[140px]" title={file.name}>
                      {file.name}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(idx);
                    }}
                    className="text-slate-500 hover:text-red-400 p-1 rounded transition-colors cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Process CTA Button */}
      <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        {isCachedHit && (
          <div className="text-xs text-emerald-400 flex items-center gap-1.5 bg-emerald-500/20 px-3.5 py-2 rounded-xl border border-emerald-500/30 shadow-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            <span>MD5 Hash Match: Pre-computed FAISS index re-used from cache!</span>
          </div>
        )}

        <button
          id="btn-process-documents"
          onClick={handleTriggerProcess}
          disabled={isProcessing || activeFiles.length === 0}
          className="w-full sm:w-auto ml-auto px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
              <span>{processingStep || 'Running RAG Pipeline...'}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-white fill-white" />
              <span>Process Files</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
