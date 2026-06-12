import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { TRANSFORMATION_STEPS } from '../content/transformation'
import { Reveal } from './Reveal'

function CodeBlock({ lines }: { lines: string[] }) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-slate-950 px-4 py-3 text-xs leading-5 text-slate-50 shadow-sm">
      <code>{lines.join('\n')}</code>
    </pre>
  )
}

export function TransformationTimeline() {
  return (
    <Reveal>
      <div className="grid gap-4">
        {TRANSFORMATION_STEPS.map((s, idx) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut', delay: Math.min(idx * 0.03, 0.18) }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="text-sm font-semibold text-slate-900">{s.title}</div>
                {s.subtitle ? <div className="mt-1 text-sm text-slate-600">{s.subtitle}</div> : null}
              </div>
              <span className="rounded-full bg-cream/60 px-3 py-1 text-xs font-semibold text-slate-700">
                Step {idx + 1} of {TRANSFORMATION_STEPS.length}
              </span>
            </div>
            <div className="mt-4">
              <CodeBlock lines={s.code} />
            </div>

            {idx < TRANSFORMATION_STEPS.length - 1 ? (
              <div className="mt-5 flex items-center justify-center text-blue">
                <div className="grid size-8 place-items-center rounded-full bg-slate-50">
                  <ArrowDown className="size-4" aria-hidden="true" />
                </div>
              </div>
            ) : null}
          </motion.div>
        ))}
      </div>
    </Reveal>
  )
}

