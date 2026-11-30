import React, { useRef } from 'react'
import { Crown, Loader2 } from 'lucide-react'
import type { DocumentItem as DocType } from '../../types'
import { DocumentItem } from './DocumentItem'

interface SidebarProps {
  documents: DocType[]
  activeDoc: DocType | null
  searchQuery: string
  isUploading: boolean
  onSelectDoc: (doc: DocType) => void
  onUploadFile: (file: File) => void
  onDeleteDoc: (filename: string) => void
  onOpenProModal: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({
  documents,
  activeDoc,
  searchQuery,
  isUploading,
  onSelectDoc,
  onUploadFile,
  onDeleteDoc,
  onOpenProModal,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUploadFile(e.target.files[0])
      e.target.value = '' // Reset for subsequent uploads
    }
  }

  // Filter documents by search query
  const filteredDocs = documents.filter((doc) =>
    doc.filename.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <aside className="w-64 h-full bg-[#111113] border-r border-[#1F1F23] flex flex-col justify-between flex-shrink-0 select-none">
      {/* Top Section */}
      <div className="flex flex-col p-4 flex-1 min-h-0">
        {/* Logo matching screenshot */}
        <div className="flex items-center gap-2.5 px-1 py-1 mb-6">
          <div className="relative w-7 h-7 rounded-full bg-[#FF6A00] flex items-center justify-center shadow-md shadow-orange-500/20 overflow-hidden">
            {/* SVG quadrant slices matching TalkToPDF logo in screenshot */}
            <svg viewBox="0 0 24 24" className="w-full h-full fill-white">
              {/* Pie slices */}
              <circle cx="12" cy="12" r="12" fill="#FF6A00" />
              <path d="M12 12 L12 0 A12 12 0 0 1 24 12 Z" fill="#FFA34D" />
              <path d="M12 12 L0 12 A12 12 0 0 1 12 0 Z" fill="#FF7A1A" />
              <circle cx="12" cy="12" r="3.5" fill="#111113" />
            </svg>
          </div>
          <span className="text-base font-bold tracking-tight text-white">
            TalkToPDF
          </span>
        </div>

        {/* Add New PDF Button matching reference */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.txt,.docx"
          className="hidden"
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="w-full py-2.5 px-4 mb-6 rounded-full border border-zinc-700 hover:border-zinc-500 bg-[#161619] hover:bg-zinc-800/80 text-white text-xs font-medium flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.98] disabled:opacity-60"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#FF7A1A]" />
              <span>Uploading & Indexing...</span>
            </>
          ) : (
            <>
              <div className="w-4 h-4 rounded-full border border-zinc-400 flex items-center justify-center text-[10px] leading-none">
                +
              </div>
              <span>Add new PDF</span>
            </>
          )}
        </button>

        {/* Document List */}
        <div className="flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
          {filteredDocs.length === 0 ? (
            <div className="text-center py-8 text-xs text-zinc-500">
              {searchQuery ? 'No matching documents' : 'No documents uploaded yet'}
            </div>
          ) : (
            filteredDocs.map((doc) => (
              <DocumentItem
                key={doc.filename}
                doc={doc}
                isActive={activeDoc?.filename === doc.filename}
                onSelect={onSelectDoc}
                onDelete={onDeleteDoc}
              />
            ))
          )}
        </div>
      </div>

      {/* Bottom Pro Access Card matching screenshot */}
      <div className="p-3 border-t border-[#1F1F23]">
        <div className="p-4 rounded-2xl bg-[#17171A] border border-[#242429] flex flex-col">
          <div className="flex items-center gap-1.5">
            <h4 className="text-xs font-bold text-white tracking-wide">
              Become Pro Access
            </h4>
          </div>
          <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
            Try your experience using more features
          </p>

          <button
            onClick={onOpenProModal}
            className="mt-3.5 w-full py-2 px-3 rounded-full bg-[#FF7A1A] hover:bg-[#FF882E] active:scale-[0.98] transition-all text-white font-bold text-[11px] tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-md shadow-orange-600/30"
          >
            <Crown className="w-3.5 h-3.5 fill-white" />
            <span>UPGRADE PRO</span>
          </button>
        </div>
      </div>
    </aside>
  )
}
