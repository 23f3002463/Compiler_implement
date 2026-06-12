import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-bgMain">
      <div className="mx-auto w-full max-w-6xl px-4 py-9 sm:px-6 sm:py-11">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-panelDark px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-white/70">
            <Sparkles className="size-4 text-cyan" aria-hidden="true" />
            COMPILER DESIGN • UNIT I
          </div>

          <h1 className="mt-4 text-balance text-[42px] font-semibold tracking-[-0.03em] text-card sm:text-5xl">
            Phases of a Compiler
          </h1>

          <p className="mt-3 max-w-2xl text-pretty text-sm leading-6 text-white/74 sm:text-base sm:leading-7">
            A compiler transforms source code through six sequential phases. Select any phase to explore its role,
            input, output, and transformation.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

