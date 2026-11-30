import React, { useState } from 'react'
import type { ChatMessage } from '../../types'
import { ChevronDown, ChevronRight, Bookmark } from 'lucide-react'

interface MessageBubbleProps {
  message: ChatMessage
  onCitationClick: (page: number) => void
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  onCitationClick,
}) => {
  const [showChunks, setShowChunks] = useState(false)
  const isUser = message.sender === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end mb-4 animate-fadeIn">
        {/* User Bubble matching reference: Dark bubble with orange border */}
        <div className="max-w-[85%] bg-[#161619] border border-[#FF7A1A]/70 text-zinc-100 rounded-2xl rounded-tr-sm px-4 py-2.5 text-xs shadow-md leading-relaxed">
          {message.text}
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start mb-4 animate-fadeIn">
      <div className="max-w-[85%] space-y-2">
        {/* Assistant Bubble matching reference: dark grey bubble */}
        <div className="bg-[#1C1C20] text-zinc-200 rounded-2xl rounded-tl-sm px-4 py-2.5 text-xs shadow-md leading-relaxed whitespace-pre-wrap">
          {message.isLoading ? (
            <div className="flex items-center gap-1.5 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A1A] animate-pulse" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A1A] animate-pulse delay-150" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A1A] animate-pulse delay-300" />
            </div>
          ) : (
            message.text
          )}
        </div>

        {/* Source Citations */}
        {message.sources && message.sources.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1 pl-1">
            {message.sources.map((source, idx) => (
              <button
                key={idx}
                onClick={() => source.page && onCitationClick(source.page)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#18181C] border border-zinc-800 hover:border-[#FF7A1A]/50 text-[10px] text-zinc-300 hover:text-white transition-all cursor-pointer"
                title="Click to jump to page in PDF"
              >
                <Bookmark className="w-2.5 h-2.5 text-[#FF7A1A]" />
                <span className="truncate max-w-[140px]">{source.file}</span>
                {source.page && (
                  <span className="text-[#FF7A1A] font-semibold">
                    p.{source.page}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Retrieved Chunks (RAG Debug Drawer) */}
        {message.chunks && message.chunks.length > 0 && (
          <div className="pl-1">
            <button
              onClick={() => setShowChunks(!showChunks)}
              className="inline-flex items-center gap-1 text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              {showChunks ? (
                <ChevronDown className="w-3 h-3 text-[#FF7A1A]" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
              <span>Retrieved Chunks ({message.chunks.length})</span>
            </button>

            {showChunks && (
              <div className="mt-2 space-y-2 p-2 bg-[#121214] border border-zinc-800/80 rounded-xl text-[11px] text-zinc-400">
                {message.chunks.map((chunk, idx) => (
                  <div
                    key={idx}
                    className="p-2 bg-[#18181C] rounded border border-zinc-800/60"
                  >
                    <div className="flex items-center justify-between text-[9px] text-zinc-500 mb-1">
                      <span className="font-mono text-[#FF7A1A]">
                        Chunk #{idx + 1}
                      </span>
                      {chunk.page && <span>Page {chunk.page}</span>}
                    </div>
                    <div className="text-zinc-300 text-[10px] leading-relaxed line-clamp-3 hover:line-clamp-none transition-all">
                      {chunk.content || chunk.preview}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
