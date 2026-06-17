import { useEffect, useRef, useState } from 'react'
import { Play, Shield, Terminal, ArrowRight, CornerDownRight } from 'lucide-react'

export function ScrollScalePlayer() {
  const containerRef = useRef(null)
  const [scale, setScale] = useState(0.8)
  const [opacity, setOpacity] = useState(0.8)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const viewportHeight = window.innerHeight

      const start = viewportHeight
      const end = viewportHeight * 0.25

      let scrollProgress = 0
      if (rect.top <= start) {
        scrollProgress = (start - rect.top) / (start - end)
      }

      scrollProgress = Math.max(0, Math.min(1, scrollProgress))

      setScale(0.8 + scrollProgress * 0.2)
      setOpacity(0.7 + scrollProgress * 0.3)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Simulate playback timeline progress
  useEffect(() => {
    let interval
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 0
          return prev + 0.8
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isPlaying])

  return (
    <div className="w-full bg-[#050505] py-32 flex flex-col items-center justify-center overflow-hidden border-t border-white/5">
      <div className="text-center mb-16 max-w-[800px] px-6">
        <span className="text-[12px] uppercase tracking-[0.25em] text-[#3B8BD4] font-semibold">
          cinematic demo
        </span>
        <h2 className="text-[36px] md:text-[54px] font-semibold tracking-[-0.05em] mt-4 leading-tight">
          Watch the Overlay OS in action.
        </h2>
        <p className="text-[16px] text-white/50 mt-4 leading-relaxed">
          See SHAIL autonomously monitor terminal outputs, sync context to Claude, and execute filesystem macros with human permission loops.
        </p>
      </div>

      {/* Scaling Player Frame */}
      <div
        ref={containerRef}
        style={{
          transform: `scale(${scale})`,
          opacity: opacity,
          width: '100%',
          maxWidth: '1300px',
          transition: 'transform 100ms ease-out, opacity 100ms ease-out',
        }}
        className="px-6 md:px-12"
      >
        <div className="relative aspect-video rounded-[36px] border border-white/10 bg-[#0A0A0C] overflow-hidden shadow-[0_0_100px_rgba(59,139,212,0.08)] flex items-center justify-center group">
          
          {/* Main Visuals: Play state / Idle state */}
          {!isPlaying ? (
            /* Idle Screen Placeholder */
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-10 transition-all duration-500">
              <button
                onClick={() => setIsPlaying(true)}
                className="w-20 h-20 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-2xl z-20"
              >
                <Play className="w-8 h-8 fill-white text-white ml-1" />
              </button>
              <span className="text-[12px] uppercase tracking-[0.2em] text-white/40 mt-6 font-mono">
                Click to play workflow simulation (60s)
              </span>
            </div>
          ) : (
            /* Live Simulated Walkthrough Screen */
            <div className="absolute inset-0 bg-[#050507] p-8 flex flex-col justify-between font-mono text-[11px] text-white/70 transition-all duration-500">
              {/* Top window headers */}
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div className="flex gap-1.5 items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  <span className="text-[10px] text-white/30 ml-4">SHAIL Session #124 - Active</span>
                </div>
                <div className="flex items-center gap-4 text-[10px] text-white/40">
                  <span>Model: Gemma 4 (Local)</span>
                  <span>CPU: 4.2%</span>
                </div>
              </div>

              {/* Center workspace grid */}
              <div className="grid grid-cols-2 gap-8 my-6 flex-1">
                {/* Left side: Terminal & Code agent */}
                <div className="border border-white/5 bg-black/40 rounded-xl p-5 flex flex-col justify-between">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Terminal className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-wider">Local shell</span>
                  </div>
                  <div className="space-y-2 mt-4 text-[10.5px]">
                    <div className="text-white/40">$ shail run tests</div>
                    <div>&gt; Checking index.html... <span className="text-emerald-400">[Valid]</span></div>
                    <div>&gt; Compiling stylesheets... <span className="text-emerald-400">[Completed]</span></div>
                    {progress > 40 && (
                      <div className="text-cyan-400 flex items-center gap-1.5">
                        <CornerDownRight className="w-3.5 h-3.5" />
                        Injecting context memory...
                      </div>
                    )}
                    {progress > 70 && <div className="text-emerald-400 animate-pulse">✔ Build succeeded in 124ms</div>}
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded overflow-hidden mt-6">
                    <div className="h-full bg-emerald-400 transition-all duration-300" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                {/* Right side: Security consent box */}
                <div className="border border-[#3B8BD4]/20 bg-[#3B8BD4]/5 rounded-xl p-5 flex flex-col justify-between">
                  <div className="flex items-center gap-2 text-[#3B8BD4]">
                    <Shield className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-wider">Security consent required</span>
                  </div>
                  
                  <div className="space-y-3 mt-4">
                    <div className="text-white/80 font-medium">Allow CodeAgent to write file:</div>
                    <div className="p-2.5 rounded bg-black/60 border border-white/5 text-[10px] text-white/50">
                      File: src/components/Router.jsx
                      <br />
                      Action: REPLACE_FILE_CONTENT
                    </div>
                    <div className="text-[9.5px] text-white/40 leading-relaxed">
                      SHAIL detected a compile error and generated a path fix. Verify and execute.
                    </div>
                  </div>

                  <div className="flex gap-2.5 mt-6">
                    <button className="flex-1 h-9 bg-white text-black font-semibold rounded-lg text-[10px] uppercase tracking-wider">
                      Approve & Exec
                    </button>
                    <button className="px-4 h-9 border border-white/10 rounded-lg text-[10px] uppercase tracking-wider text-white/60">
                      Deny
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom timeline controls */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <button
                  onClick={() => setIsPlaying(false)}
                  className="text-[10px] uppercase tracking-wider text-white/40 hover:text-white/80 transition-colors"
                >
                  Stop Simulation
                </button>
                <div className="flex items-center gap-4 text-[10px] text-white/40">
                  <span>0:{(Math.floor(progress * 0.6)).toString().padStart(2, '0')} / 1:00</span>
                  <div className="w-24 h-1 bg-white/10 rounded overflow-hidden">
                    <div className="h-full bg-[#3B8BD4]" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Background image mockup (visible before play) */}
          {!isPlaying && (
            <img
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1600&auto=format&fit=crop"
              alt="SHAIL Workspace Automation Demo"
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30 pointer-events-none"
            />
          )}

        </div>
      </div>
    </div>
  )
}
