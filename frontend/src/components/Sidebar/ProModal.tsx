import React from 'react'
import { X, Crown, Check, Sparkles } from 'lucide-react'

interface ProModalProps {
  isOpen: boolean
  onClose: () => void
}

export const ProModal: React.FC<ProModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#161619] border border-zinc-800 rounded-3xl p-6 shadow-2xl shadow-orange-950/20 text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Crown Icon */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF6A00] to-[#FFA048] flex items-center justify-center shadow-lg shadow-orange-500/20 mb-4">
          <Crown className="w-6 h-6 text-white" />
        </div>

        <h3 className="text-xl font-bold tracking-tight">Upgrade to Pro Access</h3>
        <p className="text-zinc-400 text-xs mt-1">
          Supercharge your research with unlimited documents and advanced AI reasoning.
        </p>

        {/* Features List */}
        <div className="space-y-3 mt-5">
          {[
            'Unlimited PDF uploads up to 1,000 pages',
            'Gemini 1.5 Pro deep document reasoning',
            'Precise paragraph & diagram citation links',
            'Export full conversation notes as PDF & Markdown',
            'Optical Character Recognition (OCR) for scanned PDFs',
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 text-xs text-zinc-200">
              <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Check className="w-2.5 h-2.5" />
              </div>
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* Pricing card */}
        <div className="mt-6 p-4 rounded-2xl bg-[#1C1C20] border border-zinc-800/80 flex items-baseline justify-between">
          <div>
            <div className="text-xs text-zinc-400">Monthly Plan</div>
            <div className="text-2xl font-black text-white mt-0.5">$9<span className="text-xs text-zinc-400 font-normal"> / month</span></div>
          </div>
          <span className="text-[10px] font-semibold text-[#FF7A1A] bg-[#FF7A1A]/10 border border-[#FF7A1A]/30 px-2 py-0.5 rounded-full">
            7-Day Free Trial
          </span>
        </div>

        {/* Upgrade Action */}
        <button
          onClick={onClose}
          className="w-full mt-5 py-3 rounded-full bg-gradient-to-r from-[#FF6A00] via-[#FF7A1A] to-[#FF8C38] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-500/25 hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Start Free Trial
        </button>

        <p className="text-center text-[10px] text-zinc-500 mt-3">
          Cancel anytime. No credit card required for trial.
        </p>
      </div>
    </div>
  )
}
