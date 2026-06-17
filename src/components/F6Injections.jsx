import { useEffect, useState } from 'react'
import { Sparkles, X, ChevronRight } from 'lucide-react'

const INJECTIONS = {
  capabilities: {
    title: 'F6 Context Injection',
    module: 'capabilities_grid_state',
    size: '1.8 KB',
    details: 'Auto-sync: active_bento_grid_hover, mouse_ghost_cursor',
  },
  carousel: {
    title: 'F6 Context Injection',
    module: 'integrations_fabric_state',
    size: '3.2 KB',
    details: 'Linked: vscode_logs -> terminal_state -> claude_chat',
  },
  roadmap: {
    title: 'F6 Context Injection',
    module: 'consent_fabric_blueprint',
    size: '5.4 KB',
    details: 'Loaded: event_state_sync, accessibility_object_tree',
  },
}

export function F6Injections() {
  const [activeCard, setActiveCard] = useState(null)
  const [closedCards, setClosedCards] = useState({})

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -40% 0px',
      threshold: 0.1,
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id
        if (entry.isIntersecting && !closedCards[id] && INJECTIONS[id]) {
          setActiveCard({ id, ...INJECTIONS[id] })
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    // Observe elements
    const ids = ['capabilities', 'carousel', 'roadmap']
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [closedCards])

  const handleClose = () => {
    if (activeCard) {
      setClosedCards((prev) => ({ ...prev, [activeCard.id]: true }))
      setActiveCard(null)
    }
  }

  if (!activeCard) return null

  return (
    <div className="fixed right-6 bottom-24 z-40 w-[300px] border border-[#3B8BD4]/30 bg-[#0A0A0C]/90 p-5 rounded-2xl backdrop-blur-md shadow-2xl animate-slide-in font-mono text-[10.5px]">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-3">
        <div className="flex items-center gap-1.5 text-[#3B8BD4]">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span className="font-semibold uppercase tracking-wider">{activeCard.title}</span>
        </div>
        <button onClick={handleClose} className="text-white/30 hover:text-white/70">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Body details */}
      <div className="space-y-2 text-white/70">
        <div className="flex justify-between">
          <span className="text-white/40">Inject Module:</span>
          <span className="text-cyan-300 font-semibold">{activeCard.module}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/40">Packet Size:</span>
          <span>{activeCard.size}</span>
        </div>
        <div className="border-t border-white/5 pt-2 mt-2 text-[9px] text-white/40 leading-relaxed">
          {activeCard.details}
        </div>
      </div>

      {/* Slide status indicator */}
      <div className="mt-3.5 flex items-center justify-between text-[8px] text-[#3B8BD4] uppercase tracking-wider border-t border-white/5 pt-2">
        <span>Injection Engine Ready</span>
        <ChevronRight className="w-3 h-3 animate-ping" />
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(120%) scale(0.9);
            opacity: 0;
          }
          to {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 450ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  )
}
