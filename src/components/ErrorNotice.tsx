import React from 'react';
import { ErrorState } from '../types';
import { AlertTriangle, HelpCircle, XCircle } from 'lucide-react';

interface ErrorNoticeProps {
  error: ErrorState | null;
  onClear: () => void;
}

export const ErrorNotice: React.FC<ErrorNoticeProps> = ({ error, onClear }) => {
  if (!error) return null;

  return (
    <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5 text-red-200 relative shadow-xl backdrop-blur-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-red-500/20 rounded-xl text-red-400 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs">
            <h4 className="text-sm font-bold text-red-300">{error.title}</h4>
            <p>
              <strong className="text-red-400">Why it happened:</strong> {error.why}
            </p>
            <p className="text-red-300/90 pt-1">
              <strong className="text-emerald-400">How to fix it:</strong> {error.fix}
            </p>
          </div>
        </div>

        <button
          onClick={onClear}
          className="text-red-400 hover:text-red-200 p-1 rounded-lg transition-colors cursor-pointer"
        >
          <XCircle className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
