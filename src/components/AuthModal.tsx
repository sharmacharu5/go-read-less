import React from 'react';
import { X, UserCheck, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onLogin: (email: string, role: 'user' | 'admin') => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#09090e] border border-white/10 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden backdrop-blur-2xl">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-indigo-300">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                {currentUser ? 'Account Profile' : 'User Account'}
              </h3>
              <p className="text-xs text-slate-400">
                {currentUser ? 'Manage active session in GoReadLess' : 'Select user profile for GoReadLess'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Account Selector Body */}
        <div className="p-6 space-y-4">
          {currentUser ? (
            <div className="space-y-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-sm">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">{currentUser.name}</div>
                    <div className="text-xs text-slate-400">{currentUser.email}</div>
                  </div>
                </div>
                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                  <span>Role Permissions:</span>
                  <span className="px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded font-semibold capitalize">
                    {currentUser.role}
                  </span>
                </div>
              </div>

              {/* Log Out Option */}
              <button
                id="btn-logout"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4 text-rose-400" />
                <span>Log Out</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-xs text-slate-400 mb-2">
                Select user profile to continue using GoReadLess Document Assistant:
              </div>

              <button
                onClick={() => {
                  onLogin('user@goreadless.ai', 'user');
                  onClose();
                }}
                className="w-full p-4 rounded-xl border border-indigo-500/30 bg-indigo-600/20 hover:bg-indigo-600/30 text-white shadow-lg shadow-indigo-500/10 transition-all cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-300">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-sm text-white">Demo User</div>
                    <div className="text-xs text-slate-400">user@goreadless.ai</div>
                  </div>
                </div>
                <UserIcon className="w-5 h-5 text-indigo-400" />
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-black/40 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

