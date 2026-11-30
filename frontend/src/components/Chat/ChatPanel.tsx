import React, { useState, useRef, useEffect } from 'react'
import {
  Download,
  SquarePen,
  RotateCcw,
  Trash2,
  CornerDownLeft,
  Loader2,
  Sparkles,
} from 'lucide-react'
import type { ChatMessage } from '../../types'
import { MessageBubble } from './MessageBubble'
import { NotesModal } from './NotesModal'

interface ChatPanelProps {
  messages: ChatMessage[]
  documentName: string
  isAnswering: boolean
  onSendMessage: (question: string) => void
  onClearChat: () => void
  onCitationClick: (page: number) => void
}

export const ChatPanel: React.FC<ChatPanelProps> = ({
  messages,
  documentName,
  isAnswering,
  onSendMessage,
  onClearChat,
  onCitationClick,
}) => {
  const [inputValue, setInputValue] = useState('')
  const [notesModalOpen, setNotesModalOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isAnswering])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isAnswering) return

    onSendMessage(inputValue.trim())
    setInputValue('')
  }

  // Export full chat transcript
  const handleExportChat = () => {
    let transcript = `TalkToPDF Chat Export - ${documentName}\n`
    transcript += `Date: ${new Date().toLocaleString()}\n\n`

    messages.forEach((m) => {
      transcript += `${m.sender.toUpperCase()}: ${m.text}\n`
      if (m.sources && m.sources.length > 0) {
        transcript += `Sources: ${m.sources.map((s) => `${s.file} (p.${s.page})`).join(', ')}\n`
      }
      transcript += '\n'
    })

    const blob = new Blob([transcript], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Chat_${documentName.replace(/\.[^/.]+$/, '')}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="w-[380px] lg:w-[420px] h-full bg-[#121214] flex flex-col justify-between flex-shrink-0 select-none">
      {/* Header matching screenshot */}
      <div className="h-14 px-5 border-b border-[#1F1F23] flex items-center justify-between flex-shrink-0 bg-[#121214]">
        {/* Title: "Let's Talk" */}
        <h2 className="text-sm font-semibold tracking-wide text-zinc-100">
          Let's Talk
        </h2>

        {/* 4 Action Icons matching reference */}
        <div className="flex items-center gap-1.5 text-zinc-400">
          <button
            onClick={handleExportChat}
            className="p-1.5 rounded-lg hover:text-white hover:bg-zinc-800 transition-colors"
            title="Download chat transcript"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={() => setNotesModalOpen(true)}
            className="p-1.5 rounded-lg hover:text-white hover:bg-zinc-800 transition-colors"
            title="Document summary notes"
          >
            <SquarePen className="w-4 h-4" />
          </button>
          <button
            onClick={onClearChat}
            className="p-1.5 rounded-lg hover:text-white hover:bg-zinc-800 transition-colors"
            title="Reset conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={onClearChat}
            className="p-1.5 rounded-lg hover:text-red-400 hover:bg-red-500/10 transition-colors"
            title="Clear all messages"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            onCitationClick={onCitationClick}
          />
        ))}

        {/* Typing indicator */}
        {isAnswering && (
          <div className="flex justify-start mb-4">
            <div className="bg-[#1C1C20] text-zinc-300 rounded-2xl rounded-tl-sm px-4 py-2.5 text-xs shadow-md flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7A1A] animate-spin" />
              <span>Thinking with Gemini RAG...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area matching screenshot */}
      <div className="p-4 bg-[#121214] border-t border-[#1F1F23]">
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask your question..."
            disabled={isAnswering}
            className="w-full pl-4 pr-11 py-3 bg-[#17171A] border border-[#26262B] rounded-full text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors shadow-inner"
          />

          {/* Send Return Arrow Button */}
          <button
            type="submit"
            disabled={!inputValue.trim() || isAnswering}
            className="absolute right-1.5 w-8 h-8 rounded-full bg-[#202024] hover:bg-[#FF7A1A] text-zinc-400 hover:text-white disabled:opacity-40 disabled:hover:bg-[#202024] disabled:hover:text-zinc-400 flex items-center justify-center transition-all duration-150 cursor-pointer"
            title="Send (Enter)"
          >
            {isAnswering ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CornerDownLeft className="w-3.5 h-3.5" />
            )}
          </button>
        </form>
      </div>

      {/* Summary Notes Modal */}
      <NotesModal
        isOpen={notesModalOpen}
        onClose={() => setNotesModalOpen(false)}
        messages={messages}
        documentName={documentName}
      />
    </div>
  )
}
