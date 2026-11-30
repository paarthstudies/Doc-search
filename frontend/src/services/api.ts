import type { DocumentItem, ChatResponse } from '../types'

const BASE_URL = ''

export async function fetchDocuments(): Promise<DocumentItem[]> {
  try {
    const res = await fetch(`${BASE_URL}/documents`)
    if (!res.ok) {
      throw new Error(`Failed to fetch documents: ${res.statusText}`)
    }
    return await res.json()
  } catch (err) {
    console.error('Error fetching documents:', err)
    // Fallback if backend is not yet started
    return [
      { filename: 'It ends with us.pdf', size: 2400, modified: Date.now() - 3600000, pageCount: 3 },
      { filename: 'Rich dad poor dad.pdf', size: 3800, modified: Date.now() - 7200000, pageCount: 5 },
      { filename: 'AtomicHabit.PDF', size: 3100, modified: Date.now(), pageCount: 4 },
    ]
  }
}

export async function uploadDocument(file: File): Promise<{ message: string }> {
  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch(`${BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.detail || `Upload failed with status ${res.status}`)
  }

  return await res.json()
}

export async function selectDocument(filename: string): Promise<void> {
  try {
    const res = await fetch(`${BASE_URL}/select-document/${encodeURIComponent(filename)}`, {
      method: 'POST',
    })
    if (!res.ok) {
      console.warn('Backend select-document returned status:', res.status)
    }
  } catch (err) {
    console.warn('Failed to notify backend of document change:', err)
  }
}

export async function sendChatMessage(question: string): Promise<ChatResponse> {
  const res = await fetch(`${BASE_URL}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ question }),
  })

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.detail || `Chat request failed: ${res.statusText}`)
  }

  return await res.json()
}

export async function clearChatHistory(): Promise<void> {
  try {
    await fetch(`${BASE_URL}/clear-chat`, {
      method: 'POST',
    })
  } catch (err) {
    console.warn('Failed to clear chat history on backend:', err)
  }
}

export async function deleteDocument(filename: string): Promise<void> {
  try {
    await fetch(`${BASE_URL}/documents/${encodeURIComponent(filename)}`, {
      method: 'DELETE',
    })
  } catch (err) {
    console.warn('Failed to delete document on backend:', err)
  }
}

export function getDocumentUrl(filename: string): string {
  return `${BASE_URL}/documents/${encodeURIComponent(filename)}`
}
