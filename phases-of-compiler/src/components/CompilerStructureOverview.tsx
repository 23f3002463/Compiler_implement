import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'

export function CompilerStructureOverview() {
  return (
    <Reveal>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="text-sm font-semibold text-slate-900">What is a compiler?</div>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            A compiler converts a <span className="font-semibold text-slate-800">source program</span> into an equivalent{' '}
            <span className="font-semibold text-slate-800">target program (machine code)</span>. To do this reliably, it
            works in multiple phases—each phase focuses on a specific kind of analysis or translation step.
          </p>

          <div className="mt-5 rounded-xl bg-cream/35 p-4">
            <div className="text-xs font-semibold text-slate-700">Simple visual flow</div>
            <div className="mt-3 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
              <div className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm">
                Source Program
              </div>
              <div className="mx-auto flex items-center gap-2 text-blue">
                <ArrowRight className="size-5" />
              </div>
              <div className="rounded-xl bg-navy px-3 py-2 text-sm font-semibold text-white shadow-sm">Compiler</div>
              <div className="mx-auto flex items-center gap-2 text-blue">
                <ArrowRight className="size-5" />
              </div>
              <div className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm">
                Target Program
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="text-sm font-semibold text-slate-900">Why phases are needed</div>
          <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
            <li className="rounded-xl bg-slate-50 p-3">
              <span className="font-semibold text-slate-900">Separation of concerns:</span> each phase performs a focused
              task (tokens, grammar, meaning, IR, optimization, target code).
            </li>
            <li className="rounded-xl bg-slate-50 p-3">
              <span className="font-semibold text-slate-900">Better error reporting:</span> errors are detected as early
              as possible, with phase-specific messages.
            </li>
            <li className="rounded-xl bg-slate-50 p-3">
              <span className="font-semibold text-slate-900">Portability &amp; optimization:</span> intermediate code
              enables machine-independent optimizations and multiple target architectures.
            </li>
          </ul>
        </div>
      </div>
    </Reveal>
  )
}

