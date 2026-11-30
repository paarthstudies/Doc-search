import React, { useState } from 'react'
import { Search, ShieldCheck, Settings, LogOut } from 'lucide-react'

interface NavbarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  onOpenProModal: () => void
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  onOpenProModal,
}) => {
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header className="h-14 px-6 bg-[#0E0E10] border-b border-[#1A1A1E] flex items-center justify-between flex-shrink-0">
      {/* Search Input matching screenshot */}
      <div className="relative w-72">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-zinc-500">
          <Search className="w-3.5 h-3.5" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search your PDF"
          className="w-full pl-9 pr-4 py-1.5 bg-[#141416] border border-[#232328] rounded-full text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors"
        />
      </div>

      {/* User Avatar on right matching screenshot */}
      <div className="relative">
        <button
          onClick={() => setProfileOpen(!profileOpen)}
          className="relative block rounded-full ring-2 ring-transparent hover:ring-[#FF7A1A]/50 transition-all cursor-pointer overflow-hidden w-8 h-8"
          title="Account profile"
        >
          {/* User profile image matching young woman portrait in reference */}
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80"
            alt="User profile"
            className="w-full h-full object-cover rounded-full"
          />
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-11 z-50 w-52 py-2 bg-[#18181B] border border-zinc-800 rounded-2xl shadow-2xl shadow-black/80 text-xs text-zinc-300">
            <div className="px-4 py-2 border-b border-zinc-800/80">
              <div className="font-semibold text-white">Sarah Jenkins</div>
              <div className="text-[10px] text-zinc-400">sarah.jenkins@example.com</div>
              <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-2.5 h-2.5" />
                <span>Active Member</span>
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={() => {
                  setProfileOpen(false)
                  onOpenProModal()
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2 hover:bg-zinc-800/60 text-[#FF7A1A] font-medium text-left"
              >
                <span>Upgrade to Pro Plan</span>
              </button>
              <button
                onClick={() => setProfileOpen(false)}
                className="w-full flex items-center gap-2.5 px-4 py-2 hover:bg-zinc-800/60 hover:text-white text-left"
              >
                <Settings className="w-3.5 h-3.5 text-zinc-400" />
                <span>Preferences</span>
              </button>
              <button
                onClick={() => setProfileOpen(false)}
                className="w-full flex items-center gap-2.5 px-4 py-2 hover:bg-zinc-800/60 text-zinc-400 hover:text-white text-left"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
