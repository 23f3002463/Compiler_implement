import { useMemo, useState } from 'react'
import { COMPILER_PHASES, SAMPLE_STATEMENT, type PhaseId } from './content/compilerPhases'
import { HeroSection } from './components/HeroSection'
import { CompilerPipeline } from './components/CompilerPipeline'
import { SymbolTableSection } from './components/SymbolTableSection'
import { ErrorHandlingSection } from './components/ErrorHandlingSection'

export default function App() {
  const [activePhaseId, setActivePhaseId] = useState<PhaseId>('lexical')
  const [exploredIds, setExploredIds] = useState<Set<PhaseId>>(() => new Set(['lexical']))

  const activePhase = useMemo(() => {
    return COMPILER_PHASES.find((p) => p.id === activePhaseId) ?? COMPILER_PHASES[0]
  }, [activePhaseId])

  return (
    <div className="min-h-dvh bg-bgMain">
      <HeroSection />

      <main className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 sm:pb-12">
        {/* Source input card */}
        <div className="rounded-2xl border border-white/10 bg-panelDark p-5 shadow-card sm:p-6">
          <div className="text-[11px] font-semibold tracking-[0.18em] text-white/70">SOURCE</div>

          <div className="mt-3 rounded-2xl border border-borderWarm bg-card px-5 py-4 shadow-cardSoft">
            <div className="flex items-center gap-4">
              <div className="text-[11px] font-semibold tracking-[0.18em] text-black/55">position</div>
              <div className="h-5 w-px bg-black/10" aria-hidden="true" />
              <div className="min-w-0 font-mono text-[13.5px] leading-6 text-black/85">{SAMPLE_STATEMENT}</div>
            </div>
          </div>
        </div>

        {/* Progress / status */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-panelDark p-5 shadow-card sm:p-6">
          <div className="flex items-center justify-between gap-4 text-xs font-semibold tracking-[-0.01em] text-white/70">
            <div>
              Viewing: <span className="text-card">{activePhase.name}</span>
            </div>
            <div>
              <span className="text-card">{exploredIds.size}</span> / 6 explored
            </div>
          </div>

          <div className="mt-3 h-2.5 rounded-full bg-white/10">
            <div
              className="h-2.5 rounded-full shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
              style={{
                width: `${(exploredIds.size / 6) * 100}%`,
                background: 'linear-gradient(90deg, #346FCD 0%, #55C1C3 55%, #79CCCC 100%)',
              }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Pipeline list + expanded phase */}
        <div className="mt-5">
          <CompilerPipeline
            phases={COMPILER_PHASES}
            activePhaseId={activePhaseId}
            onSelectPhase={(id) => {
              setActivePhaseId(id)
              setExploredIds((prev) => new Set([...prev, id]))
            }}
          />
        </div>

        {/* Cross-cutting concerns (2 cards only) */}
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <SymbolTableSection />
          <ErrorHandlingSection />
        </div>
      </main>
    </div>
  )
}
