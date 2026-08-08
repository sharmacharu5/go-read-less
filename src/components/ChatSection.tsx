import React, { useState } from 'react';
import { Send, ThumbsUp, ThumbsDown, BookOpen, ChevronDown, ChevronUp, Sparkles, Check, FileText } from 'lucide-react';
import { ChatMessage, Source } from '../types';

interface ChatSectionProps {
  messages: ChatMessage[];
  onSendMessage: (query: string) => void;
  onSendFeedback: (messageId: string, feedbackType: 'helpful' | 'not_helpful') => void;
  isLoading: boolean;
  selectedDocName?: string;
}

export const ChatSection: React.FC<ChatSectionProps> = ({
  messages,
  onSendMessage,
  onSendFeedback,
  isLoading,
  selectedDocName,
}) => {
  const [inputQuery, setInputQuery] = useState('');
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() || isLoading) return;
    onSendMessage(inputQuery.trim());
    setInputQuery('');
  };

  const toggleSources = (msgId: string) => {
    setExpandedSources((prev) => ({
      ...prev,
      [msgId]: !prev[msgId],
    }));
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl shadow-2xl p-6 backdrop-blur-2xl space-y-6 max-w-4xl mx-auto">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-indigo-300">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>GoReadLess Reading Assistant</span>
            </h2>
            <p className="text-xs text-slate-400">
              {selectedDocName ? `Grounded answers from ${selectedDocName}` : 'Ask questions about your uploaded document'}
            </p>
          </div>
        </div>

        {selectedDocName && (
          <span className="px-3 py-1 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            {selectedDocName}
          </span>
        )}
      </div>

      {/* Messages Scroll Area */}
      <div className="space-y-6 max-h-[550px] overflow-y-auto custom-scrollbar pr-2">
        {messages.length === 0 ? (
          <div className="text-center py-12 space-y-3 bg-black/20 border border-white/5 rounded-2xl p-8">
            <BookOpen className="w-10 h-10 text-indigo-400 mx-auto" />
            <h3 className="text-base font-bold text-white">Ask your first question</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              Type any question below. GoReadLess retrieves relevant passages from your document and generates a grounded answer with verified sources.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col gap-2 ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              {/* Message Bubble */}
              <div
                className={`p-5 rounded-2xl max-w-[85%] space-y-3 ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 font-medium'
                    : 'bg-black/40 border border-white/10 text-slate-200 backdrop-blur-md shadow-xl'
                }`}
              >
                {/* Confidence Badge for Assistant */}
                {msg.role === 'assistant' && msg.confidence && (
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="text-[11px] font-medium text-slate-400">
                      Confidence based on retrieved evidence:
                    </span>
                    <span
                      className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border uppercase tracking-wider ${
                        msg.confidence === 'High'
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                          : msg.confidence === 'Medium'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                          : 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                      }`}
                    >
                      {msg.confidence} Confidence
                    </span>
                  </div>
                )}

                {/* Content text */}
                <div className="text-sm leading-relaxed whitespace-pre-wrap font-sans">
                  {msg.content}
                </div>

                {/* Sources & Feedback for Assistant */}
                {msg.role === 'assistant' && (
                  <div className="pt-3 border-t border-white/10 space-y-3">
                    {/* Expandable Sources Dropdown */}
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="space-y-2">
                        <button
                          onClick={() => toggleSources(msg.id)}
                          className="flex items-center gap-1.5 text-xs text-indigo-300 hover:text-indigo-200 font-semibold cursor-pointer transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>
                            {expandedSources[msg.id] ? 'Hide Sources' : 'View Sources'} ({msg.sources.length})
                          </span>
                          {expandedSources[msg.id] ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {expandedSources[msg.id] && (
                          <div className="space-y-2 pt-1">
                            {msg.sources.map((src, idx) => (
                              <div
                                key={idx}
                                className="bg-black/50 border border-white/10 rounded-xl p-3 text-xs space-y-1"
                              >
                                <div className="flex items-center justify-between text-indigo-300 font-medium">
                                  <span>Source: {src.source} (Page {src.page})</span>
                                  <span className="text-[10px] text-slate-400">
                                    Relevance: {(src.similarity * 100).toFixed(1)}%
                                  </span>
                                </div>
                                {src.excerpt && (
                                  <p className="text-slate-300 text-[11px] font-sans italic line-clamp-3 bg-white/5 p-2 rounded-lg border border-white/5">
                                    "{src.excerpt}"
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Feedback Buttons */}
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                      <span>Was this answer helpful?</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onSendFeedback(msg.id, 'helpful')}
                          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                            msg.feedbackGiven === 'helpful'
                              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 font-bold'
                              : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                          }`}
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span>Helpful</span>
                          {msg.feedbackGiven === 'helpful' && <Check className="w-3 h-3 text-emerald-400 ml-0.5" />}
                        </button>

                        <button
                          onClick={() => onSendFeedback(msg.id, 'not_helpful')}
                          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                            msg.feedbackGiven === 'not_helpful'
                              ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 font-bold'
                              : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                          }`}
                        >
                          <ThumbsDown className="w-3 h-3" />
                          <span>Not Helpful</span>
                          {msg.feedbackGiven === 'not_helpful' && <Check className="w-3 h-3 text-rose-400 ml-0.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-black/40 border border-white/10 rounded-2xl p-4 text-xs text-indigo-300 flex items-center gap-2 animate-pulse">
              <Sparkles className="w-4 h-4 animate-spin text-indigo-400" />
              <span>Retrieving relevant information & generating grounded answer...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Box */}
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask a question about your document..."
          disabled={isLoading}
          className="w-full bg-black/50 border border-white/10 rounded-xl py-3.5 pl-4 pr-12 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-sans"
        />
        <button
          type="submit"
          disabled={!inputQuery.trim() || isLoading}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-lg transition-all cursor-pointer shadow-md"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
