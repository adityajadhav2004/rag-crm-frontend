export type DocumentStatus = 'Draft' | 'Processing' | 'Ready' | 'Failed' | 'Archived' | 'Deleted'

export interface DocumentVersion {
  id: string;
  versionNumber: number;
  filename: string;
  url?: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface DocumentAccessRule {
  id: string;
  type: 'department' | 'role' | 'user';
  targetId: string;
  targetName: string;
}

export interface DocumentChunkPreview {
  id: string;
  content: string;
  pageNumber?: number;
  section?: string;
}

export interface Document {
  id: string;
  title: string;
  type: string;
  department: string;
  ownerId: string;
  ownerName: string;
  accessLevel: 'public' | 'internal' | 'restricted';
  language: string;
  status: DocumentStatus;
  createdAt: string;
  updatedAt: string;
  currentVersion: DocumentVersion;
  versions?: DocumentVersion[];
  accessRules?: DocumentAccessRule[];
  tags: string[];
  failureReason?: string;
}
