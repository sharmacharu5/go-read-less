/**
 * GoReadLess V2 TypeScript Definitions
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface DocumentRecord {
  id: string;
  userId: string;
  filename: string;
  fileType: string;
  fileSize: number;
  uploadTimestamp: string;
  processingStatus: 'processing' | 'ready' | 'failed';
  pageCount: number;
  chunkCount: number;
  embeddingModel: string;
}

export interface Source {
  source: string;
  page: number;
  similarity: number;
  excerpt?: string;
}

export interface TextChunk {
  chunk_id: number;
  text: string;
  source: string;
  page: number;
  char_count: number;
  similarity_score?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  confidence?: 'High' | 'Medium' | 'Low';
  sources?: Source[];
  feedbackGiven?: 'helpful' | 'not_helpful';
  debugData?: DebugData;
}

export interface DebugData {
  prompt: string;
  queryClass: string;
  expandedQuery: string;
  top5Retrieved: TextChunk[];
  rerankedTop3: TextChunk[];
  similarityScores: number[];
  embeddingModel: string;
  embeddingDim: number;
  vectorCount: number;
  latencyMs: number;
}

export interface PipelineStats {
  chunk_size: number;
  chunk_overlap: number;
  total_chunks: number;
  embedding_model: string;
  embedding_dim: number;
  vector_count: number;
  avg_chunk_len: number;
  page_count: number;
}

export interface MetricsData {
  metrics: {
    totalUsers: number;
    activeUsers: number;
    documentsUploaded: number;
    questionsAsked: number;
    successfulProcesses: number;
    feedbackCount: number;
    positiveFeedbackPct: number;
    positiveFeedbackCount: number;
    negativeFeedbackCount: number;
    northStarResolutionRate: string;
  };
  aiQuality: {
    retrievalRelevance: string;
    answerGroundedness: string;
    hallucinationRate: string;
    evaluationPassRate: string;
    avgSimilarityScore: string;
    confidenceDistribution: {
      high: number;
      medium: number;
      low: number;
    };
  };
  performance: {
    avgProcessingTimeMs: number;
    avgRetrievalTimeMs: number;
    avgLlmResponseTimeMs: number;
    cacheHitRate: string;
  };
  recentConversations: any[];
}

export interface EvaluationRecord {
  id: string;
  timestamp: string;
  passRate: number;
  groundednessScore: number;
  retrievalScore: number;
  hallucinationRate: number;
  avgLatencyMs: number;
  totalTests: number;
}

export interface FailureRecord {
  id: string;
  evalId: string;
  question: string;
  generatedAnswer: string;
  expectedAnswer: string;
  failureCategory: string;
  rootCause: string;
  suggestedFix: string;
  timestamp: string;
}

export interface PythonFile {
  path: string;
  name: string;
  content: string;
  description: string;
}

export interface ErrorState {
  title: string;
  why: string;
  fix: string;
}
