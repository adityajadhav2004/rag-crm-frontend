export type Confidence = 'high' | 'medium' | 'low' | 'insufficient'

export interface ChatCitation {
  id: string;
  documentId: string;
  documentTitle: string;
  documentType: string;
  version: number;
  pageNumber?: number;
  sectionTitle?: string;
  excerpt: string;
  filename: string;
  url?: string;
  relevanceScore: number;
}

export interface PolicyResult {
  isAllowed: boolean;
  reason?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  confidence?: Confidence;
  citations?: ChatCitation[];
  policyResult?: PolicyResult;
  isStreaming?: boolean;
}

export interface ChatResponse {
  message: ChatMessage;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages?: ChatMessage[];
}

export interface Feedback {
  id: string;
  messageId: string;
  isHelpful: boolean;
  reason?: string;
  comment?: string;
  createdAt: string;
}
