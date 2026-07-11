export interface SearchFilters {
  department?: string[];
  documentType?: string[];
  language?: string[];
  region?: string[];
  dateRange?: [string, string]; // start, end
  version?: string;
  tags?: string[];
}

export interface SearchResult {
  id: string;
  documentId: string;
  documentTitle: string;
  version: number;
  pageNumber?: number;
  sectionTitle?: string;
  excerpt: string;
  filename: string;
  url?: string;
  relevanceScore: number;
  documentStatus: string;
  
  // Optional admin-only fields
  vectorScore?: number;
  keywordScore?: number;
  rerankScore?: number;
}
