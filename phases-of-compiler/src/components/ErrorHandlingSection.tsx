import { AlertTriangle } from 'lucide-react'
import { Reveal } from './Reveal'

export function ErrorHandlingSection() {
  return (
    <Reveal>
      <div className="h-full rounded-2xl border border-white/10 bg-panelDark p-5 shadow-card sm:p-6">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/5 shadow-[0_10px_20px_rgba(0,0,0,0.18)]">
            <AlertTriangle className="size-4 text-cream" aria-hidden="true" />
          </div>
          <div className="text-sm font-semibold tracking-[-0.01em] text-card">Error Detection &amp; Reporting</div>
        </div>
        <p className="mt-3 text-sm leading-6 text-white/72">
          Every phase can detect errors — lexical errors, syntax errors, semantic mismatches, and code-generation
          issues. The compiler must report them clearly and support recovery where possible.
        </p>
      </div>
    </Reveal>
  )
}

