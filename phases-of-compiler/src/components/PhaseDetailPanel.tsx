import { motion } from 'framer-motion'
import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react'
import type { CompilerPhase } from '../content/compilerPhases'

export function PhaseDetailPanel({ phase }: { phase: CompilerPhase }) {
  return (
    <motion.div
      key={phase.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold text-slate-900">
            {phase.name} <span className="text-sm font-semibold text-slate-500">({phase.badge})</span>
          </div>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{phase.description}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <ArrowDownToLine className="size-4 text-teal" /> Input
          </div>
          <div className="mt-2 text-sm font-semibold text-slate-900">{phase.inputTitle}</div>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 px-4 py-3 text-xs leading-5 text-slate-50 shadow-sm">
            <code>{phase.inputBody}</code>
          </pre>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <ArrowUpFromLine className="size-4 text-teal" /> Output
          </div>
          <div className="mt-2 text-sm font-semibold text-slate-900">{phase.outputTitle}</div>
          <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 px-4 py-3 text-xs leading-5 text-slate-50 shadow-sm">
            <code>{phase.outputBody}</code>
          </pre>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {phase.chips.map((c) => (
          <span key={c} className="rounded-full bg-cream/60 px-3 py-1 text-xs font-semibold text-slate-700">
            {c}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

