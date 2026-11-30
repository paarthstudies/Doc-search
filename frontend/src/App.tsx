import React, { useState, useEffect } from 'react'
import { Sidebar } from './components/Sidebar/Sidebar'
import { Navbar } from './components/Navbar/Navbar'
import { PdfViewer } from './components/PdfViewer/PdfViewer'
import { ChatPanel } from './components/Chat/ChatPanel'
import { ProModal } from './components/Sidebar/ProModal'
import type { DocumentItem, ChatMessage } from './types'
import {
  fetchDocuments,
  uploadDocument,
  selectDocument,
  sendChatMessage,
  clearChatHistory,
  deleteDocument,
} from './services/api'

export const App: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentItem[]>([])
  const [activeDoc, setActiveDoc] = useState<DocumentItem | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isAnswering, setIsAnswering] = useState(false)
  const [proModalOpen, setProModalOpen] = useState(false)
  const [targetPage, setTargetPage] = useState<number | null>(null)

  // Seed messages matching the exact reference screenshot
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: 'Hello, ask me anything!',
      timestamp: new Date().toISOString(),
    },
    {
      id: 'reference-user-msg',
      sender: 'user',
      text: 'Lorem Ipsum is simply dummy text of the printing?',
      timestamp: new Date().toISOString(),
    },
  ])

  // Initial load: fetch documents from backend
  useEffect(() => {
    loadDocuments()
  }, [])

  const loadDocuments = async () => {
    try {
      const docs = await fetchDocuments()
      setDocuments(docs)

      // Set AtomicHabit.PDF as active if present, or first document
      if (!activeDoc && docs.length > 0) {
        const atomic = docs.find((d) => d.filename.toLowerCase().includes('atomic'))
        setActiveDoc(atomic || docs[0])
      }
    } catch (err) {
      console.error('Failed to load documents:', err)
    }
  }

  // Document selection
  const handleSelectDoc = async (doc: DocumentItem) => {
    setActiveDoc(doc)
    setTargetPage(1)
    await selectDocument(doc.filename)

    // Add brief info bubble in chat
    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        sender: 'assistant',
        text: `Switched active document to "${doc.filename}". You can now ask questions about it.`,
        timestamp: new Date().toISOString(),
      },
    ])
  }

  // Upload new document
  const handleUploadFile = async (file: File) => {
    setIsUploading(true)
    try {
      await uploadDocument(file)
      await loadDocuments()

      const newDoc: DocumentItem = {
        filename: file.name,
        size: file.size,
        modified: Date.now(),
        pageCount: 4,
      }
      setActiveDoc(newDoc)
      setTargetPage(1)

      setMessages([
        {
          id: String(Date.now()),
          sender: 'assistant',
          text: `Document "${file.name}" uploaded and indexed successfully! What would you like to know?`,
          timestamp: new Date().toISOString(),
        },
      ])
    } catch (err: any) {
      alert(`Upload error: ${err.message || 'Failed to upload document'}`)
    } finally {
      setIsUploading(false)
    }
  }

  // Delete document
  const handleDeleteDoc = async (filename: string) => {
    if (!confirm(`Delete "${filename}"?`)) return
    try {
      await deleteDocument(filename)
      const updatedDocs = documents.filter((d) => d.filename !== filename)
      setDocuments(updatedDocs)
      if (activeDoc?.filename === filename) {
        setActiveDoc(updatedDocs[0] || null)
      }
    } catch (err) {
      console.error('Failed to delete document:', err)
    }
  }

  // Send question to RAG pipeline
  const handleSendMessage = async (question: string) => {
    const userMsg: ChatMessage = {
      id: String(Date.now()),
      sender: 'user',
      text: question,
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMsg])
    setIsAnswering(true)

    try {
      const response = await sendChatMessage(question)

      const assistantMsg: ChatMessage = {
        id: String(Date.now() + 1),
        sender: 'assistant',
        text: response.answer,
        timestamp: new Date().toISOString(),
        sources: response.sources,
        chunks: response.retrieved_chunks,
      }

      setMessages((prev) => [...prev, assistantMsg])
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: String(Date.now() + 1),
        sender: 'assistant',
        text: `Error: ${err.message || 'Unable to retrieve answer. Please make sure the backend server is running.'}`,
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMsg])
    } finally {
      setIsAnswering(false)
    }
  }

  // Clear chat
  const handleClearChat = async () => {
    await clearChatHistory()
    setMessages([
      {
        id: String(Date.now()),
        sender: 'assistant',
        text: 'Hello, ask me anything!',
        timestamp: new Date().toISOString(),
      },
    ])
  }

  // Jump to page in PDF when citation is clicked
  const handleCitationClick = (page: number) => {
    setTargetPage(page)
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0D0D0F] text-zinc-100 font-sans">
      {/* Left Sidebar */}
      <Sidebar
        documents={documents}
        activeDoc={activeDoc}
        searchQuery={searchQuery}
        isUploading={isUploading}
        onSelectDoc={handleSelectDoc}
        onUploadFile={handleUploadFile}
        onDeleteDoc={handleDeleteDoc}
        onOpenProModal={() => setProModalOpen(true)}
      />

      {/* Main Container (Top Navbar + Center PDF Viewer + Right Chat) */}
      <div className="flex-1 flex flex-col h-full min-w-0">
        {/* Top Navbar */}
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenProModal={() => setProModalOpen(true)}
        />

        {/* Center Panel (PDF Viewer) & Right Panel (AI Chat) */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          <PdfViewer
            document={activeDoc}
            targetPage={targetPage}
          />

          <ChatPanel
            messages={messages}
            documentName={activeDoc?.filename || 'AtomicHabit.PDF'}
            isAnswering={isAnswering}
            onSendMessage={handleSendMessage}
            onClearChat={handleClearChat}
            onCitationClick={handleCitationClick}
          />
        </div>
      </div>

      {/* Upgrade Pro Modal */}
      <ProModal
        isOpen={proModalOpen}
        onClose={() => setProModalOpen(false)}
      />
    </div>
  )
}

export default App
