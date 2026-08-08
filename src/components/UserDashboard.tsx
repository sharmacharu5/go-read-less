import React, { useState } from 'react';
import { UploadArea } from './UploadArea';
import { DocumentRecord, User } from '../types';
import { FileText, Trash2, MessageSquare, Clock, CheckCircle2, BookOpen, Layers } from 'lucide-react';

interface UserDashboardProps {
  currentUser: User | null;
  documents: DocumentRecord[];
  selectedDocId: string | null;
  onSelectDocument: (docId: string) => void;
  onDeleteDocument: (docId: string) => void;
  onUploadFile: (files: File[]) => void;
  isProcessing: boolean;
  processingStep: string;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  currentUser,
  documents,
  selectedDocId,
  onSelectDocument,
  onDeleteDocument,
  onUploadFile,
  isProcessing,
  processingStep,
}) => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Landing Hero Section */}
      <div className="text-center space-y-4 py-6 bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent border border-white/10 rounded-3xl p-8 backdrop-blur-2xl shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold tracking-wide uppercase shadow-sm">
          <BookOpen className="w-3.5 h-3.5" />
          <span>GoReadLess</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-sans">
          GoReadLess
        </h1>
        <p className="text-xl font-medium text-indigo-200 tracking-wide">
          Read Less. Understand More.
        </p>
        <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          Upload a document. Ask questions. Get answers grounded in your content.
        </p>
      </div>

      {/* Upload New Document Zone */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-2xl shadow-xl space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          <span>Upload New Document</span>
        </h2>
        <UploadArea
          onUpload={onUploadFile}
          isProcessing={isProcessing}
          processingStep={processingStep}
        />
      </div>

      {/* Previously Uploaded Documents Library ("Your Documents") */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-2xl shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-400" />
              <span>Your Documents</span>
            </h2>
            <p className="text-xs text-slate-400">
              Select a previously processed document or switch context
            </p>
          </div>
          <span className="px-3 py-1 text-xs font-mono font-bold bg-white/10 text-slate-300 rounded-full border border-white/10">
            {(documents || []).length} {(documents || []).length === 1 ? 'file' : 'files'}
          </span>
        </div>

        {(!documents || documents.length === 0) ? (
          <div className="text-center py-10 space-y-2 border border-dashed border-white/10 rounded-xl bg-black/20">
            <FileText className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-sm text-slate-400 font-medium">No documents uploaded yet.</p>
            <p className="text-xs text-slate-500">Upload a PDF, DOCX, or TXT document above to start asking questions.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(documents || []).map((doc) => {
              const isSelected = doc.id === selectedDocId;
              const formattedSize = (doc.fileSize / 1024).toFixed(1) + ' KB';
              const formattedDate = new Date(doc.uploadTimestamp).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });

              return (
                <div
                  key={doc.id}
                  className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'bg-indigo-600/20 border-indigo-500/50 shadow-xl shadow-indigo-500/10'
                      : 'bg-black/30 border-white/10 hover:border-white/20 hover:bg-black/40'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <div className="p-2 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-indigo-300 shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="truncate">
                          <h3 className="text-sm font-bold text-white truncate" title={doc.filename}>
                            {doc.filename}
                          </h3>
                          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono mt-0.5">
                            <span>{doc.fileType}</span>
                            <span>•</span>
                            <span>{doc.pageCount} {doc.pageCount === 1 ? 'page' : 'pages'}</span>
                            <span>•</span>
                            <span>{doc.chunkCount} chunks</span>
                          </div>
                        </div>
                      </div>

                      {isSelected && (
                        <span className="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center gap-1 shrink-0">
                          <CheckCircle2 className="w-3 h-3" />
                          Active
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        Uploaded: {formattedDate}
                      </span>
                      <span>{formattedSize}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => onSelectDocument(doc.id)}
                      className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500'
                          : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{isSelected ? 'Ready to Chat' : 'Ask Questions'}</span>
                    </button>

                    <button
                      onClick={() => onDeleteDocument(doc.id)}
                      title="Delete document"
                      className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 rounded-xl transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
