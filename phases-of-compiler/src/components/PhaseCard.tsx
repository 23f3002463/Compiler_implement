import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import type { CompilerPhase } from '../content/compilerPhases'

export function PhaseCard({
  phase,
  isActive,
  onSelect,
}: {
  phase: CompilerPhase
  isActive: boolean
  onSelect: () => void
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      className={[
        'group relative w-full rounded-2xl border bg-white p-4 text-left shadow-sm transition',
        isActive ? 'border-teal/70 ring-2 ring-teal/30' : 'border-slate-200 hover:border-slate-300',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-slate-900">{phase.name}</div>
          <div className="mt-1 text-xs font-medium text-slate-500">
            {phase.badge ? `(${phase.badge})` : '\u00A0'}
          </div>
        </div>
        <div
          className={[
            'grid size-8 place-items-center rounded-xl border text-slate-600 transition',
            isActive ? 'border-teal/40 bg-teal/10 text-slate-800' : 'border-slate-200 bg-slate-50 group-hover:bg-white',
          ].join(' ')}
          aria-hidden="true"
        >
          <ChevronDown className={['size-4 transition-transform', isActive ? 'rotate-180' : 'rotate-0'].join(' ')} />
        </div>
      </div>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{phase.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-cream/60 px-3 py-1 text-xs font-semibold text-slate-700">
          Input: {phase.inputTitle}
        </span>
        <span className="rounded-full bg-cyan/15 px-3 py-1 text-xs font-semibold text-slate-700">
          Output: {phase.outputTitle}
        </span>
      </div>
    </motion.button>
  )
}

