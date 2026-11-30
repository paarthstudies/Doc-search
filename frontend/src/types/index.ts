export interface DocumentItem {
  filename: string
  size: number
  modified: number
  pageCount?: number
}

export interface SourceCitation {
  file: string
  page: number | null
}

export interface RetrievedChunk {
  content: string
  preview: string
  metadata: Record<string, unknown>
  page: number | null
}

export interface ChatMessage {
  id: string
  sender: 'assistant' | 'user'
  text: string
  timestamp: string
  sources?: SourceCitation[]
  chunks?: RetrievedChunk[]
  isLoading?: boolean
}

export interface ChatResponse {
  answer: string
  sources: SourceCitation[]
  retrieved_chunks: RetrievedChunk[]
}
