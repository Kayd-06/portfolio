import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, GitCommitHorizontal, ShieldCheck, Terminal, Undo2 } from 'lucide-react'

const STAGES = [
  {
    step: '01',
    title: 'Git Push',
    detail: 'A push to main triggers the release workflow.',
    tip: 'Source change lands on main and starts the Go release CLI.',
    Icon: GitCommitHorizontal,
  },
  {
    step: '02',
    title: 'Go Release CLI',
    detail: 'Builds, tags, and deploys the new version.',
    tip: 'The Go tool builds the app, deploys it, and records the previous version for rollback.',
    Icon: Terminal,
  },
  {
    step: '03',
    title: '86 E2E & Smoke Checks',
    detail: 'API e2e suite plus live post-deploy smoke tests.',
    tip: '86 API end-to-end tests on local PostgreSQL, then live smoke tests against the new deployment.',
    Icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'Live / Auto-Rollback',
    detail: 'Healthy builds stay live; failures roll back.',
    tip: 'If any smoke check fails, the pipeline automatically rolls back to the previous release.',
    Icon: Undo2,
  },
]

export function ReleasePipeline() {
  const [active, setActive] = useState<number | null>(null)
  const reduce = useReducedMotion()

  return (
    <div className="mt-7 rounded-xl border border-white/8 bg-[#09090b]/80 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Go Release Pipeline</div>
        <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
          <CheckCircle2 className="h-3 w-3 text-[#4ea885]" />
          smoke tests gate every release
        </div>
      </div>

      <div className="relative mt-5">
        {/* Connector: horizontal on desktop, vertical on mobile */}
        <div className="pointer-events-none absolute left-[19px] top-4 bottom-4 w-px bg-white/10 md:left-6 md:right-6 md:top-[19px] md:bottom-auto md:h-px md:w-auto">
          {!reduce && (
            <>
              <motion.span
                className="absolute hidden h-px w-16 bg-gradient-to-r from-transparent via-[#e8914f] to-transparent md:block"
                animate={{ left: ['-8%', '100%'] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
              />
              <motion.span
                className="absolute left-0 h-12 w-px bg-gradient-to-b from-transparent via-[#e8914f] to-transparent md:hidden"
                animate={{ top: ['-10%', '100%'] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
              />
            </>
          )}
        </div>

        <ol className="relative grid gap-5 md:grid-cols-4 md:gap-4">
          {STAGES.map((s, i) => {
            const isActive = active === i
            const isLast = i === STAGES.length - 1
            return (
              <li
                key={s.step}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group relative flex gap-4 outline-none md:flex-col md:gap-3"
              >
                <motion.div
                  animate={{
                    borderColor: isActive ? 'rgba(217,119,54,0.8)' : 'rgba(255,255,255,0.12)',
                    scale: isActive ? 1.06 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-[#111114] ${
                    isLast ? 'text-[#4ea885]' : 'text-[#e8914f]'
                  }`}
                >
                  <s.Icon className="h-4 w-4" />
                </motion.div>

                <div className="min-w-0 pt-0.5 md:pt-0">
                  <div className="font-mono text-[10px] text-[#d97736]">{s.step}</div>
                  <div className="mt-0.5 font-display text-sm font-semibold text-[#f5f4ef]">{s.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{s.detail}</p>
                </div>

                <motion.div
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 4 }}
                  transition={{ duration: 0.18 }}
                  className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 hidden w-60 rounded-lg border border-[#d97736]/30 bg-[#17171c] px-3 py-2 text-xs leading-relaxed text-zinc-300 shadow-xl md:block"
                  role="tooltip"
                >
                  {s.tip}
                </motion.div>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
