import { Database } from 'lucide-react'
import { Reveal } from './Reveal'

export function SymbolTableSection() {
  return (
    <Reveal>
      <div className="h-full rounded-2xl border border-white/10 bg-panelDark p-5 shadow-card sm:p-6">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/5 shadow-[0_10px_20px_rgba(0,0,0,0.18)]">
            <Database className="size-4 text-cyan" aria-hidden="true" />
          </div>
          <div className="text-sm font-semibold tracking-[-0.01em] text-card">Symbol Table Management</div>
        </div>
        <p className="mt-3 text-sm leading-6 text-white/72">
          Stores identifiers (names, types, scopes, and attributes) for use across all six phases. Entries are typically
          created during lexical analysis and enriched by semantic and later phases.
        </p>
      </div>
    </Reveal>
  )
}

