import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useEffect } from 'react'
import type { CompilerPhase, PhaseId } from '../content/compilerPhases'

function clampLines(s: string) {
  return s.trim()
}

export function CompilerPipeline({
  phases,
  activePhaseId,
  onSelectPhase,
}: {
  phases: CompilerPhase[]
  activePhaseId: PhaseId
  onSelectPhase: (id: PhaseId) => void
}) {
  useEffect(() => {
    const el = document.getElementById(`phase-${activePhaseId}`)
    if (!el) return
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [activePhaseId])

  return (
    <div className="rounded-2xl border border-white/10 bg-panelDark p-5 shadow-card sm:p-6">
      <div className="relative">
        <div className="pointer-events-none absolute left-[18px] top-3 h-[calc(100%-12px)] w-px bg-white/10" />

        <div className="grid gap-3">
          {phases.map((phase) => {
            const isActive = phase.id === activePhaseId
            return (
              <div key={phase.id} id={`phase-${phase.id}`} className="relative">
                <div className="grid grid-cols-[44px_1fr] gap-3">
                  <div className="relative flex items-start justify-center pt-[18px]">
                    <div
                      className={[
                        'size-3 rounded-full ring-4 transition',
                        isActive ? 'ring-white/10' : 'ring-transparent',
                      ].join(' ')}
                      style={{ backgroundColor: phase.color }}
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectPhase(phase.id)}
                      className={[
                        'group relative flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition',
                        'bg-card text-black shadow-cardSoft',
                        'will-change-transform hover:-translate-y-[1px] hover:shadow-card',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/35',
                        isActive
                          ? 'border-borderWarm'
                          : 'border-borderWarm/80 hover:border-borderWarm hover:shadow-[0_18px_44px_rgba(0,0,0,0.22),0_0_0_1px_rgba(216,210,196,0.55)]',
                      ].join(' ')}
                      style={
                        isActive
                          ? {
                              boxShadow: `0 18px 44px rgba(0,0,0,0.22), 0 0 0 1px ${phase.color}40`,
                            }
                          : undefined
                      }
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-black/10 bg-black/[0.04] text-xs font-semibold tracking-[0.14em] text-black/70">
                          {phase.number}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[15px] font-semibold tracking-[-0.012em] text-black/90">
                            {phase.name}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="hidden rounded-full border border-borderWarm bg-cardInner px-3 py-1 text-xs font-semibold text-black/75 shadow-[0_1px_0_rgba(0,0,0,0.06)] sm:inline-flex">
                          {phase.badge}
                        </span>
                        <ChevronDown
                          className={[
                            'size-4 text-black/60 transition-transform duration-200',
                            isActive ? 'rotate-180' : 'rotate-0',
                          ].join(' ')}
                          aria-hidden="true"
                        />
                      </div>

                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-b-2xl opacity-70 transition-opacity group-hover:opacity-100"
                        style={{ backgroundColor: phase.color }}
                        aria-hidden="true"
                      />

                      <div
                        className="pointer-events-none absolute inset-y-0 left-0 w-[3px] rounded-l-2xl opacity-0 transition-opacity"
                        style={{ backgroundColor: phase.color, opacity: isActive ? 1 : undefined }}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div
                            className="mt-3 rounded-2xl border border-borderWarm bg-card p-5 shadow-cardSoft sm:p-6"
                            style={{ boxShadow: `0 10px 28px rgba(0, 0, 0, 0.16), 0 0 0 1px ${phase.color}26` }}
                          >
                            <p className="text-sm leading-6 text-black/78">{clampLines(phase.description)}</p>

                            <div className="mt-4 grid gap-5 md:grid-cols-2">
                              <div className="rounded-2xl border border-borderWarm bg-cardInner p-4">
                                <div className="text-[11px] font-semibold tracking-[0.18em] text-black/60">INPUT</div>
                                <div className="mt-2 text-sm font-semibold text-black/85">{phase.inputTitle}</div>
                                <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-black/10 bg-black/[0.04] p-3 font-mono text-[12.5px] leading-5 text-black/78">
                                  <code>{phase.inputBody}</code>
                                </pre>
                              </div>

                              <div className="rounded-2xl border border-borderWarm bg-cardInner p-4">
                                <div className="text-[11px] font-semibold tracking-[0.18em] text-black/60">OUTPUT</div>
                                <div className="mt-2 text-sm font-semibold text-black/85">{phase.outputTitle}</div>
                                <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-black/10 bg-black/[0.04] p-3 font-mono text-[12.5px] leading-5 text-black/78">
                                  <code>{phase.outputBody}</code>
                                </pre>
                              </div>
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2">
                              {phase.chips.map((c) => (
                                <span
                                  key={c}
                                  className="inline-flex items-center rounded-full border border-borderWarm bg-cardInner px-3 py-1 text-[11px] font-semibold tracking-[-0.01em] text-black/70"
                                >
                                  {c}
                                </span>
                              ))}
                            </div>

                            {phase.helperNote ? (
                              <div className="mt-4 text-xs leading-5 text-black/55">{phase.helperNote}</div>
                            ) : null}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

