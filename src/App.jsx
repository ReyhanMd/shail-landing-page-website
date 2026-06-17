import { useState } from 'react'
import { ArrowRight, Circle, ShieldCheck, CheckCircle2 } from 'lucide-react'

function Github({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function Linkedin({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
import { TextGlitch } from './components/TextGlitch.jsx'
import { CursorTracker } from './components/CursorTracker.jsx'
import { ConstellationAnimation } from './components/ConstellationAnimation.jsx'
import { CapabilitiesGrid } from './components/CapabilitiesGrid.jsx'
import { ScrollScalePlayer } from './components/ScrollScalePlayer.jsx'
import { IntegrationsCarousel } from './components/IntegrationsCarousel.jsx'
import { BlueprintRoadmap } from './components/BlueprintRoadmap.jsx'
import { F6Injections } from './components/F6Injections.jsx'

export default function ShailLandingPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setEmail('')
    }, 4000)
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white overflow-hidden selection:bg-white selection:text-black">
      {/* Signature ambient cursor tracker */}
      <CursorTracker />

      {/* Scroll-triggered context injection engine */}
      <F6Injections />

      {/* Hero fold */}
      <HeroSection
        email={email}
        setEmail={setEmail}
        submitted={submitted}
        handleSubmit={handleSubmit}
      />

      {/* Section 2: Bento Capabilities Grid */}
      <div id="capabilities">
        <CapabilitiesGrid />
      </div>

      {/* Section 3: Cinematic scaling demo */}
      <ScrollScalePlayer />

      {/* Section 4: Split integrations carousel */}
      <div id="carousel">
        <IntegrationsCarousel />
      </div>

      {/* Section 5: Technical blueprint roadmap */}
      <div id="roadmap">
        <BlueprintRoadmap />
      </div>

      {/* Section 6: Team & Trust Layer */}
      <TeamAndTrustSection />

      {/* Section 7: Final CTA Footer */}
      <FinalCTAFooter
        email={email}
        setEmail={setEmail}
        submitted={submitted}
        handleSubmit={handleSubmit}
      />
    </main>
  )
}

function HeroSection({ email, setEmail, submitted, handleSubmit }) {
  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-20 py-24 border-b border-white/5 bg-[#050505] overflow-hidden">
      <div className="max-w-[1600px] mx-auto w-full grid lg:grid-cols-[0.95fr_1.05fr] gap-20 items-center">
        <div className="relative z-10 space-y-10">
          
          <div className="inline-flex items-center gap-3 border border-white/10 rounded-full px-6 py-3 bg-white/[0.02] backdrop-blur-sm">
            <Circle className="w-2 h-2 fill-cyan-300 text-cyan-300 animate-pulse" />
            <span className="text-[12px] tracking-[0.28em] uppercase text-cyan-200/90 font-medium">
              Overlay Context Layer
            </span>
          </div>

          <div className="leading-[0.88] tracking-[-0.08em] font-semibold text-[64px] sm:text-[88px] lg:text-[104px]">
            <TextGlitch text="STOP" delay={0.0} />
            <TextGlitch text="RE-" delay={0.1} />
            <TextGlitch text="EXPLAINING" delay={0.2} />
            <TextGlitch text="YOUR" gradientClass="from-cyan-300 to-cyan-200" delay={0.3} />
            <TextGlitch text="WORK." delay={0.4} />
          </div>

          <p className="text-[18px] md:text-[21px] leading-[1.65] text-white/50 max-w-[620px] font-light">
            SHAIL is an ambient context layer that synchronizes decisions, files, and intent across Claude, VS Code, Notion, and Terminal tools natively.
          </p>

          {/* Minimal Waitlist Form */}
          <div className="max-w-[480px]">
            <form onSubmit={handleSubmit} className="relative flex items-center p-1.5 border border-white/10 rounded-full bg-white/[0.02] focus-within:border-[#3B8BD4]/50 transition-all duration-300">
              <input
                type="email"
                required
                placeholder="Enter your email for the overlay alpha..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-5 py-3 text-[14px] text-white outline-none placeholder-white/30"
              />
              <button
                type="submit"
                data-hover-glow="true"
                className="h-12 px-6 bg-white text-black font-semibold rounded-full text-[13px] uppercase tracking-wider hover:opacity-90 transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
              >
                {submitted ? 'Joined' : 'Get Access'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {submitted && (
              <div className="text-[11px] text-[#3B8BD4] font-mono uppercase tracking-wider mt-3 pl-5 flex items-center gap-1.5 animate-pulse">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Waitlist registered. Welcome to the flow.
              </div>
            )}
          </div>
        </div>

        {/* Right side constellation canvas */}
        <div className="relative z-10 hidden lg:block">
          <ConstellationAnimation />
        </div>
      </div>
    </section>
  )
}

function TeamAndTrustSection() {
  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#050505]">
      <div className="max-w-[1300px] mx-auto grid lg:grid-cols-[0.4fr_0.6fr] gap-20 items-start">
        
        {/* Shail Garg Profile Card */}
        <div className="border border-white/5 bg-white/[0.01] rounded-[32px] p-10 hover:border-white/10 transition-all duration-300">
          <div className="w-20 h-20 rounded-[24px] bg-gradient-to-tr from-[#3B8BD4] to-cyan-300 flex items-center justify-center text-[36px] font-bold text-black select-none">
            SG
          </div>
          
          <h3 className="text-[24px] font-semibold mt-8 text-white/90">Shail Garg</h3>
          <p className="text-[12px] font-mono uppercase tracking-widest text-[#3B8BD4] mt-1">
            Founder & Architect
          </p>

          <p className="text-[13.5px] leading-relaxed text-white/50 mt-6">
            Building local-first compute substrates to eliminate cognitive friction and replace tedious workspace tooling layers.
          </p>

          <div className="flex gap-4 mt-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:bg-white/5 transition-colors"
            >
              <Github className="w-4 h-4 text-white/60" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center hover:bg-white/5 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-white/60" />
            </a>
          </div>
        </div>

        {/* Local-First Privacy Trust Layer */}
        <div className="space-y-10 lg:pl-10">
          <div>
            <span className="text-[12px] uppercase tracking-[0.25em] text-[#3B8BD4] font-semibold">
              Trust & Architecture
            </span>
            <h2 className="text-[36px] md:text-[48px] font-semibold tracking-[-0.05em] mt-4 leading-tight">
              On-device first. Zero surveillance.
            </h2>
          </div>

          <p className="text-[16px] leading-relaxed text-white/55 font-light">
            Typical tools index your system state into remote data warehouses. SHAIL takes the opposite approach: your context layer operates fully on your machine.
          </p>

          <div className="grid sm:grid-cols-2 gap-8 pt-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-[#3B8BD4]">
                <ShieldCheck className="w-5 h-5" />
                <h4 className="text-[15px] font-semibold">Local-First Indexing</h4>
              </div>
              <p className="text-[13px] leading-relaxed text-white/45">
                All database checkpointers, SQLite tables, and vector embeddings reside on-device.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-[#3B8BD4]">
                <Circle className="w-3.5 h-3.5 fill-[#3B8BD4] text-[#3B8BD4]" />
                <h4 className="text-[15px] font-semibold">Policy-Gated Consent</h4>
              </div>
              <p className="text-[13px] leading-relaxed text-white/45">
                Every action taken by the executor engine halts for explicit human approval via the HUD overlay.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

function FinalCTAFooter({ email, setEmail, submitted, handleSubmit }) {
  return (
    <footer className="relative py-48 px-6 md:px-12 lg:px-20 border-t border-white/5 bg-[#070709] overflow-hidden">
      
      {/* Dynamic looping background graphic */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none z-0">
        <path
          d="M -100 200 Q 500 50 1100 250 T 1700 200"
          fill="none"
          stroke="#3B8BD4"
          strokeWidth="3.5"
          strokeDasharray="6 6"
          className="animate-dash"
        />
        <path
          d="M -100 300 Q 600 450 1200 200 T 1800 350"
          fill="none"
          stroke="cyan"
          strokeWidth="2.5"
          strokeDasharray="4 4"
          className="animate-dash"
        />
      </svg>

      <div className="max-w-[800px] mx-auto text-center relative z-10 space-y-12">
        <h2 className="text-[48px] md:text-[80px] tracking-[-0.07em] font-semibold leading-tight text-white/95">
          Eliminate digital friction.
        </h2>
        
        <p className="text-[17px] md:text-[20px] leading-relaxed text-white/50 max-w-[620px] mx-auto font-light">
          Join the alpha waitlist to sync workspace memory directly across your programming and research agents.
        </p>

        {/* Waitlist Box */}
        <div className="max-w-[480px] mx-auto">
          <form onSubmit={handleSubmit} className="relative flex items-center p-1.5 border border-white/10 rounded-full bg-white/[0.02] focus-within:border-[#3B8BD4]/50 transition-all duration-300">
            <input
              type="email"
              required
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent px-5 py-3 text-[14px] text-white outline-none placeholder-white/30"
            />
            <button
              type="submit"
              data-hover-glow="true"
              className="h-12 px-6 bg-white text-black font-semibold rounded-full text-[13px] uppercase tracking-wider hover:opacity-90 transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
            >
              {submitted ? 'Registered' : 'Join Waitlist'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          {submitted && (
            <div className="text-[11px] text-[#3B8BD4] font-mono uppercase tracking-wider mt-3 pl-5 flex items-center justify-center gap-1.5 animate-pulse">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Registration complete. Welcome to the flow.
            </div>
          )}
        </div>

        <div className="text-white/20 text-[11px] font-mono uppercase tracking-[0.25em] pt-8">
          SHAIL © 2026. LOCAL-FIRST WORKSPACE CONTEXT ENGINE.
        </div>
      </div>
    </footer>
  )
}
