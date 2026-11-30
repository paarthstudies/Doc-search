import React, { useState, useRef, useEffect } from 'react'
import { MoreVertical, Download, Trash2, Eye } from 'lucide-react'
import type { DocumentItem as DocType } from '../../types'

interface DocumentItemProps {
  doc: DocType
  isActive: boolean
  onSelect: (doc: DocType) => void
  onDelete: (filename: string) => void
}

export const DocumentItem: React.FC<DocumentItemProps> = ({
  doc,
  isActive,
  onSelect,
  onDelete,
}) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  // Clean filename for display (remove .pdf extension if desired, or keep as in screenshot)
  const displayName = doc.filename.replace(/\.pdf$/i, '')

  return (
    <div
      onClick={() => onSelect(doc)}
      className={`group relative flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
        isActive
          ? 'bg-[#1C1C20] text-white shadow-sm'
          : 'text-zinc-400 hover:text-zinc-200 hover:bg-[#161619]'
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0 pr-2">
        {/* PDF icon badge matching screenshot */}
        <div className="relative flex-shrink-0 w-5 h-6 bg-red-500/15 border border-red-500/30 rounded flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-2 bg-red-400/40 rounded-bl-sm" />
          <span className="text-[8px] font-black tracking-tighter text-red-400 uppercase mt-0.5">
            PDF
          </span>
        </div>

        <span className="text-xs font-medium truncate select-none">
          {displayName}
        </span>
      </div>

      {/* 3-dots action icon */}
      <div className="relative flex-shrink-0" ref={menuRef}>
        <button
          onClick={(e) => {
            e.stopPropagation()
            setMenuOpen(!menuOpen)
          }}
          className="p-1 rounded-md text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/60 transition-colors"
          title="More options"
        >
          <MoreVertical className="w-3.5 h-3.5" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 top-7 z-50 w-36 py-1 bg-[#1A1A1E] border border-zinc-800 rounded-lg shadow-xl shadow-black/60 text-xs text-zinc-300">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onSelect(doc)
                setMenuOpen(false)
              }}
              className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-800/80 hover:text-white text-left"
            >
              <Eye className="w-3.5 h-3.5 text-zinc-400" />
              <span>Open</span>
            </button>
            <a
              href={`/documents/${encodeURIComponent(doc.filename)}`}
              download={doc.filename}
              onClick={(e) => {
                e.stopPropagation()
                setMenuOpen(false)
              }}
              className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-800/80 hover:text-white text-left"
            >
              <Download className="w-3.5 h-3.5 text-zinc-400" />
              <span>Download</span>
            </a>
            <div className="h-px bg-zinc-800/80 my-1" />
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete(doc.filename)
                setMenuOpen(false)
              }}
              className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-red-500/10 text-red-400 hover:text-red-300 text-left"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
