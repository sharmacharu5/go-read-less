/**
 * GoReadLess
 * Read Less. Understand More.
 * ====================================================
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { UserDashboard } from './components/UserDashboard';
import { ChatSection } from './components/ChatSection';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLoginForm } from './components/AdminLoginForm';
import { ConceptExplainer } from './components/ConceptExplainer';
import { AuthModal } from './components/AuthModal';
import { ErrorNotice } from './components/ErrorNotice';
import { User, DocumentRecord, ChatMessage, MetricsData, EvaluationRecord, FailureRecord, ErrorState } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>({
    id: 'usr_demo',
    email: 'user@goreadless.ai',
    name: 'Demo User',
    role: 'user',
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'user' | 'admin'>('user');
  const [userSubView, setUserSubView] = useState<'dashboard' | 'chat'>('dashboard');

  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [selectedDocName, setSelectedDocName] = useState<string | undefined>(undefined);

  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('Ready');

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoadingChat, setIsLoadingChat] = useState(false);

  const [adminMetrics, setAdminMetrics] = useState<MetricsData | null>(null);
  const [isRunningEval, setIsRunningEval] = useState(false);
  const [latestEvalRun, setLatestEvalRun] = useState<{ evalRun: EvaluationRecord; failures: FailureRecord[] } | null>(null);

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isConceptsOpen, setIsConceptsOpen] = useState(false);
  const [errorState, setErrorState] = useState<ErrorState | null>(null);

  // Fetch documents for current active user
  const fetchUserDocuments = async () => {
    try {
      const userId = currentUser ? currentUser.id : 'usr_demo';
      const res = await fetch(`/api/documents?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        setDocuments(data.documents || []);
      }
    } catch (err) {
      console.warn("Failed to fetch documents:", err);
    }
  };

  // Fetch admin metrics
  const fetchAdminMetrics = async () => {
    try {
      const res = await fetch('/api/admin/metrics');
      if (res.ok) {
        const data = await res.json();
        setAdminMetrics(data);
      }
    } catch (err) {
      console.warn("Failed to fetch metrics:", err);
    }
  };

  useEffect(() => {
    fetchUserDocuments();
    if (activeTab === 'admin' && isAdminAuthenticated) {
      fetchAdminMetrics();
    }
  }, [currentUser?.id, activeTab, isAdminAuthenticated]);

  // Login helper
  const handleLogin = (email: string, role: 'user' | 'admin') => {
    setCurrentUser({
      id: role === 'admin' ? 'usr_admin' : 'usr_demo',
      email,
      name: role === 'admin' ? 'Admin Lead' : 'Demo User',
      role,
    });
  };

  // Logout helper
  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdminAuthenticated(false);
  };

  // Admin authentication helper
  const handleAdminAuthenticate = (email: string, password: string): boolean => {
    if (password === 'admin' || password === 'admin123' || password === 'password') {
      setIsAdminAuthenticated(true);
      setCurrentUser({
        id: 'usr_admin',
        email: email || 'admin@goreadless.ai',
        name: 'Admin Lead',
        role: 'admin',
      });
      fetchAdminMetrics();
      return true;
    }
    return false;
  };

  // Process newly uploaded file
  const handleUploadFile = async (files: File[]) => {
    if (files.length === 0) return;
    const file = files[0];

    setIsProcessing(true);
    setProcessingStep('Extracting document text...');
    setErrorState(null);

    try {
      const base64Content = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      });

      setProcessingStep('Building search index...');

      const res = await fetch('/api/process-documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          files: [{ name: file.name, content: base64Content }],
          userId: currentUser?.id || 'usr_demo',
          chunkSize: 500,
          chunkOverlap: 100,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw { title: data.error || 'Processing Failed', why: data.why, fix: data.fix };
      }

      setProcessingStep('Ready');
      await fetchUserDocuments();

      setSelectedDocId(data.document.id);
      setSelectedDocName(data.document.filename);
      setMessages([]); // Reset chat for new document
      setUserSubView('chat'); // Automatically open chat view for processed doc!
    } catch (err: any) {
      setErrorState({
        title: err.title || 'Document Processing Error',
        why: err.why || 'Failed to extract text or generate embeddings.',
        fix: err.fix || 'Ensure your file is a valid PDF, TXT, or DOCX document.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // Select an existing document
  const handleSelectDocument = async (docId: string) => {
    try {
      const res = await fetch('/api/documents/select', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentId: docId }),
      });

      if (res.ok) {
        const data = await res.json();
        setSelectedDocId(docId);
        setSelectedDocName(data.document.filename);
        setUserSubView('chat');
      }
    } catch (err) {
      console.warn("Failed to select document:", err);
    }
  };

  // Delete document
  const handleDeleteDocument = async (docId: string) => {
    try {
      const res = await fetch(`/api/documents/${docId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        if (selectedDocId === docId) {
          setSelectedDocId(null);
          setSelectedDocName(undefined);
          setUserSubView('dashboard');
        }
        await fetchUserDocuments();
      }
    } catch (err) {
      console.warn("Failed to delete document:", err);
    }
  };

  // Send Chat Question
  const handleSendMessage = async (query: string) => {
    setIsLoadingChat(true);
    setErrorState(null);

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          documentId: selectedDocId,
          userId: currentUser?.id || 'usr_demo',
          history: messages,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw { title: data.error || 'Chat Error', why: data.why, fix: data.fix };
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        confidence: data.confidence,
        sources: data.sources,
        debugData: data.debugData,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      setErrorState({
        title: err.title || 'Chat Failure',
        why: err.why || 'Failed to query RAG engine or generate answer.',
        fix: err.fix || 'Verify your question and document selection.',
      });
    } finally {
      setIsLoadingChat(false);
    }
  };

  // Send Feedback
  const handleSendFeedback = async (messageId: string, feedbackType: 'helpful' | 'not_helpful') => {
    const targetMsg = messages.find((m) => m.id === messageId);
    if (!targetMsg) return;

    // Update local state
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, feedbackGiven: feedbackType } : m))
    );

    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser?.id || 'usr_demo',
          documentId: selectedDocId,
          question: targetMsg.content,
          answer: targetMsg.content,
          feedbackType,
        }),
      });
    } catch (err) {
      console.warn("Failed to save feedback:", err);
    }
  };

  // Run Admin Benchmark Evaluation
  const handleRunEvaluation = async () => {
    setIsRunningEval(true);
    try {
      const res = await fetch('/api/admin/evaluate', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setLatestEvalRun(data);
        await fetchAdminMetrics();
      }
    } catch (err) {
      console.warn("Evaluation failed:", err);
    } finally {
      setIsRunningEval(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#040407] text-slate-200 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-indigo-950/40 rounded-full blur-[140px]" />
        <div className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] bg-purple-950/30 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10">
        {/* Navigation Bar */}
        <Navbar
          currentUser={currentUser}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenConcepts={() => setIsConceptsOpen(true)}
          onOpenAuth={() => setIsAuthOpen(true)}
          selectedDocName={selectedDocName}
          isAdminAuthenticated={isAdminAuthenticated}
        />

        {/* Main Workspace View */}
        <main className="max-w-7xl mx-auto px-4 lg:px-8 py-6 space-y-6">
          <ErrorNotice error={errorState} onClear={() => setErrorState(null)} />

          <AnimatePresence mode="wait">
            {activeTab === 'user' ? (
              <motion.div
                key="user-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {userSubView === 'chat' && selectedDocId ? (
                  <div className="space-y-4 max-w-4xl mx-auto">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => setUserSubView('dashboard')}
                        className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4 text-indigo-400" />
                        <span>Back to Documents</span>
                      </button>

                      <div className="text-xs text-slate-400 font-medium">
                        Active Document: <strong className="text-white">{selectedDocName}</strong>
                      </div>
                    </div>

                    <ChatSection
                      messages={messages}
                      onSendMessage={handleSendMessage}
                      onSendFeedback={handleSendFeedback}
                      isLoading={isLoadingChat}
                      selectedDocName={selectedDocName}
                    />
                  </div>
                ) : (
                  <UserDashboard
                    currentUser={currentUser}
                    documents={documents}
                    selectedDocId={selectedDocId}
                    onSelectDocument={handleSelectDocument}
                    onDeleteDocument={handleDeleteDocument}
                    onUploadFile={handleUploadFile}
                    isProcessing={isProcessing}
                    processingStep={processingStep}
                  />
                )}
              </motion.div>
            ) : (
              <motion.div
                key="admin-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {isAdminAuthenticated ? (
                  <AdminDashboard
                    metrics={adminMetrics}
                    onRunEvaluation={handleRunEvaluation}
                    isRunningEval={isRunningEval}
                    latestEvalRun={latestEvalRun}
                    onLockAdmin={() => setIsAdminAuthenticated(false)}
                  />
                ) : (
                  <AdminLoginForm onAuthenticate={handleAdminAuthenticate} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Modals */}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          currentUser={currentUser}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />

        <ConceptExplainer
          isOpen={isConceptsOpen}
          onClose={() => setIsConceptsOpen(false)}
        />
      </div>
    </div>
  );
}
