import React, { useState, useEffect } from 'react';
import { MetricsData, EvaluationRecord, FailureRecord } from '../types';
import { Shield, Award, Users, FileText, MessageSquare, ThumbsUp, ThumbsDown, Activity, Play, AlertTriangle, CheckCircle2, Clock, Terminal, ChevronRight, Zap, RefreshCw, Lock } from 'lucide-react';

interface AdminDashboardProps {
  metrics: MetricsData | null;
  onRunEvaluation: () => void;
  isRunningEval: boolean;
  latestEvalRun: { evalRun: EvaluationRecord; failures: FailureRecord[] } | null;
  onLockAdmin?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  metrics,
  onRunEvaluation,
  isRunningEval,
  latestEvalRun,
  onLockAdmin,
}) => {
  const [selectedFailure, setSelectedFailure] = useState<FailureRecord | null>(null);

  if (!metrics) {
    return (
      <div className="flex items-center justify-center p-12 text-slate-400 gap-2">
        <RefreshCw className="w-5 h-5 animate-spin text-indigo-400" />
        <span>Loading Admin Metrics & Analytics...</span>
      </div>
    );
  }

  const { metrics: prod, aiQuality, performance } = metrics;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Admin Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-2xl shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-500/20 border border-purple-500/30 rounded-2xl text-purple-300">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <span>Admin & AI Quality Dashboard</span>
              <span className="px-2.5 py-0.5 text-xs bg-purple-500/30 text-purple-200 border border-purple-500/40 rounded-full font-mono">
                System Telemetry
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              North Star Metrics, AI Quality Evaluations, RAG Telemetry, and Failure Analytics
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onLockAdmin && (
            <button
              onClick={onLockAdmin}
              className="flex items-center gap-1.5 px-3.5 py-3 rounded-xl text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
              title="Lock Admin Dashboard"
            >
              <Lock className="w-4 h-4 text-purple-400" />
              <span>Lock Admin</span>
            </button>
          )}

          <button
            onClick={onRunEvaluation}
            disabled={isRunningEval}
            className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-purple-600/30 transition-all cursor-pointer disabled:opacity-50"
          >
            {isRunningEval ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running 20 Test Cases...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Run Benchmark Evaluation</span>
              </>
            )}
          </button>
        </div>
      </div>


      {/* NORTH STAR METRIC CARD (Hero Banner) */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-black/60 border-2 border-indigo-500/40 rounded-3xl p-8 backdrop-blur-2xl shadow-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs uppercase tracking-widest">
              <Award className="w-4 h-4 text-amber-400" />
              <span>North Star Metric</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white">
              Grounded Question Resolution Rate
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              The primary measure of user success: percentage of user questions resolved accurately using verified document evidence without hallucinations or missing answers.
            </p>
          </div>

          <div className="text-right bg-black/50 border border-indigo-500/30 rounded-2xl p-6 shadow-xl shrink-0">
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-200 to-emerald-300">
              {prod.northStarResolutionRate}
            </div>
            <div className="text-xs font-semibold text-emerald-400 flex items-center justify-end gap-1 mt-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Target Achieved (&gt;90%)</span>
            </div>
          </div>
        </div>

        {/* Resolution Breakdown Pill Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs">
          <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex items-center justify-between">
            <span className="text-slate-400">Automated Benchmark Pass Rate:</span>
            <span className="font-bold text-indigo-300">{aiQuality.evaluationPassRate}</span>
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex items-center justify-between">
            <span className="text-slate-400">Answer Groundedness:</span>
            <span className="font-bold text-emerald-300">{aiQuality.answerGroundedness}</span>
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex items-center justify-between">
            <span className="text-slate-400">User Satisfaction (👍):</span>
            <span className="font-bold text-purple-300">{prod.positiveFeedbackPct}%</span>
          </div>
        </div>
      </div>

      {/* PRODUCT METRICS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Total Users</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-white">{prod.totalUsers}</div>
          <div className="text-[11px] text-slate-400">{prod.activeUsers} Active now</div>
        </div>

        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Documents Processed</span>
            <FileText className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-white">{prod.documentsUploaded}</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>{prod.successfulProcesses} Ready</span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Questions Asked</span>
            <MessageSquare className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white">{prod.questionsAsked}</div>
          <div className="text-[11px] text-slate-400">Total conversation turns</div>
        </div>

        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>User Feedback</span>
            <ThumbsUp className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white">{prod.positiveFeedbackPct}% 👍</div>
          <div className="text-[11px] text-slate-400 flex items-center gap-2">
            <span className="text-emerald-400">{prod.positiveFeedbackCount} helpful</span>
            <span>/</span>
            <span className="text-rose-400">{prod.negativeFeedbackCount} not helpful</span>
          </div>
        </div>
      </div>

      {/* AI QUALITY & PERFORMANCE METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* AI Quality Panel */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-2xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
            <Zap className="w-4 h-4 text-indigo-400" />
            <span>AI Quality Benchmarks</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-3 bg-black/30 rounded-xl border border-white/5">
              <span className="text-slate-300 font-medium">Retrieval Relevance Score</span>
              <span className="font-bold text-indigo-300">{aiQuality.retrievalRelevance}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/30 rounded-xl border border-white/5">
              <span className="text-slate-300 font-medium">Answer Groundedness Score</span>
              <span className="font-bold text-emerald-300">{aiQuality.answerGroundedness}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/30 rounded-xl border border-white/5">
              <span className="text-slate-300 font-medium">Hallucination Rate</span>
              <span className="font-bold text-emerald-400">{aiQuality.hallucinationRate} (Low)</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/30 rounded-xl border border-white/5">
              <span className="text-slate-300 font-medium">Average Vector Cosine Similarity</span>
              <span className="font-bold text-purple-300">{aiQuality.avgSimilarityScore}</span>
            </div>
          </div>
        </div>

        {/* Performance Panel */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-2xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-white/10 pb-3">
            <Clock className="w-4 h-4 text-purple-400" />
            <span>Latency & System Performance</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-3 bg-black/30 rounded-xl border border-white/5">
              <span className="text-slate-300 font-medium">Avg Document Processing Time</span>
              <span className="font-bold font-mono text-purple-300">{performance.avgProcessingTimeMs} ms</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/30 rounded-xl border border-white/5">
              <span className="text-slate-300 font-medium">Avg FAISS Vector Retrieval Time</span>
              <span className="font-bold font-mono text-emerald-300">{performance.avgRetrievalTimeMs} ms</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/30 rounded-xl border border-white/5">
              <span className="text-slate-300 font-medium">Avg Gemini LLM Generation Time</span>
              <span className="font-bold font-mono text-indigo-300">{performance.avgLlmResponseTimeMs} ms</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-black/30 rounded-xl border border-white/5">
              <span className="text-slate-300 font-medium">Pre-computed Index Cache Hit Rate</span>
              <span className="font-bold font-mono text-amber-300">{performance.cacheHitRate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* EVALUATION FAILURE TRACKING & ROOT CAUSE ANALYSIS */}
      {latestEvalRun && (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span>Evaluation Results & Failure Tracking</span>
              </h3>
              <p className="text-xs text-slate-400">
                Run #{latestEvalRun.evalRun.id.substring(5)} • Pass Rate: {latestEvalRun.evalRun.passRate}% ({latestEvalRun.evalRun.totalTests - (latestEvalRun.failures?.length || 0)}/{latestEvalRun.evalRun.totalTests} passed)
              </p>
            </div>
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full font-mono text-xs font-bold">
              {latestEvalRun.evalRun.passRate}% Pass Rate
            </span>
          </div>

          {(!latestEvalRun.failures || latestEvalRun.failures.length === 0) ? (
            <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <p className="text-sm font-bold text-emerald-300">All 20 Evaluation Test Cases Passed!</p>
              <p className="text-xs text-slate-400">Zero retrieval, groundedness, or hallucination failures detected.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Logged Failure Cases ({latestEvalRun.failures.length}):
              </h4>
              <div className="space-y-3">
                {(latestEvalRun.failures || []).map((fail) => (
                  <div
                    key={fail.id}
                    className="p-4 bg-black/40 border border-rose-500/30 rounded-xl space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between text-rose-300 font-bold">
                      <span>Question: "{fail.question}"</span>
                      <span className="px-2 py-0.5 bg-rose-500/20 rounded font-mono text-[10px]">
                        {fail.failureCategory}
                      </span>
                    </div>
                    <div className="text-slate-300 font-sans">
                      <strong className="text-slate-400">Root Cause:</strong> {fail.rootCause}
                    </div>
                    <div className="text-emerald-300 font-sans">
                      <strong className="text-emerald-400">Suggested Fix:</strong> {fail.suggestedFix}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
