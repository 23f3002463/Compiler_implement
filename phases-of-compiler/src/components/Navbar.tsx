import { motion } from 'framer-motion'
import { BookOpenText, Layers3, Network, Route, Table2, Target } from 'lucide-react'

const LINKS: { id: string; label: string; icon: React.ComponentType<{ className?: string }> }[] =
  [
    { id: 'home', label: 'Home', icon: BookOpenText },
    { id: 'structure', label: 'Structure', icon: Network },
    { id: 'pipeline', label: 'Pipeline', icon: Route },
    { id: 'details', label: 'Phase Details', icon: Layers3 },
    { id: 'transformation', label: 'Sample Flow', icon: Target },
    { id: 'support', label: 'Symbol & Errors', icon: Table2 },
  ]

export function Navbar() {
  return (
    <div className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#home" className="group flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-xl bg-navy text-white shadow-sm">
            <Route className="size-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-900">Phases of Compiler</div>
            <div className="text-xs text-slate-500">Interactive Visualization</div>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Section navigation">
          {LINKS.map((l) => {
            const Icon = l.icon
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="group inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-700 hover:bg-cream/40 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/60"
              >
                <Icon className="size-4 text-blue group-hover:text-navy" />
                {l.label}
              </a>
            )
          })}
        </nav>

        <motion.a
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          href="#pipeline"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-navy/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/70"
        >
          Explore Phases
        </motion.a>
      </div>
    </div>
  )
}

