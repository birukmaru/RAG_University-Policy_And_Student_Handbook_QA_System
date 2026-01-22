export interface Source {
  document: string;
  excerpt: string;
}

export interface AskResponse {
  answer: string;
  sources: Source[];
}

export interface AskRequest {
  query: string;
}

export interface ApiError {
  message: string;
  status?: number;
}
