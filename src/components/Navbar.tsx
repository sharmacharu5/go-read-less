import React from 'react';
import { BookOpen, Layers, ShieldCheck, User as UserIcon, ChevronDown } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User | null;
  activeTab: 'user' | 'admin';
  setActiveTab: (tab: 'user' | 'admin') => void;
  onOpenConcepts: () => void;
  onOpenAuth: () => void;
  selectedDocName?: string;
  isAdminAuthenticated?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  activeTab,
  setActiveTab,
  onOpenConcepts,
  onOpenAuth,
  selectedDocName,
  isAdminAuthenticated = false,
}) => {
  return (
    <header id="app-header" className="sticky top-0 z-40 bg-[#08080d]/80 backdrop-blur-2xl border-b border-white/10 px-4 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-[#020203] rounded-[10px] flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-white font-sans">
                GoReadLess
              </h1>
              {selectedDocName && (
                <span className="px-2.5 py-0.5 text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {selectedDocName}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 font-medium">Read Less. Understand More.</p>
          </div>
        </div>

        {/* View Mode Navigation Tabs */}
        <div className="flex items-center gap-1.5 bg-black/50 p-1.5 rounded-xl border border-white/10 backdrop-blur-md">
          <button
            id="nav-tab-user"
            onClick={() => setActiveTab('user')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 cursor-pointer ${
              activeTab === 'user'
                ? 'bg-indigo-600/40 text-indigo-200 border border-indigo-500/50 shadow-lg shadow-indigo-500/10 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>Document Assistant</span>
          </button>

          <button
            id="nav-tab-admin"
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 cursor-pointer ${
              activeTab === 'admin'
                ? 'bg-indigo-600/40 text-indigo-200 border border-indigo-500/50 shadow-lg shadow-indigo-500/10 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            <span>Admin & Analytics</span>
            {isAdminAuthenticated ? (
              <span className="px-1.5 py-0.2 text-[10px] bg-purple-500/30 text-purple-200 rounded font-mono font-bold">Unlocked</span>
            ) : (
              <span className="px-1.5 py-0.2 text-[10px] bg-white/10 text-slate-400 rounded font-mono">Protected</span>
            )}
          </button>
        </div>

        {/* User Account & Guide Controls */}
        <div className="flex items-center gap-2">
          {currentUser ? (
            <button
              id="btn-auth-profile"
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-[10px]">
                {currentUser.name.charAt(0)}
              </div>
              <div className="text-left hidden sm:block">
                <div className="font-semibold text-white leading-none">{currentUser.name}</div>
                <div className="text-[10px] text-slate-400 leading-none capitalize mt-0.5">{currentUser.role}</div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          ) : (
            <button
              id="btn-auth-profile"
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-indigo-300 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 transition-all cursor-pointer shadow-sm"
            >
              <UserIcon className="w-4 h-4 text-indigo-400" />
              <span>User</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

