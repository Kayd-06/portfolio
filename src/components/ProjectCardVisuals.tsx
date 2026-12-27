import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const FRAME =
  'relative mt-4 aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090b]'

function WindowDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
    </div>
  )
}

/* Animated SLO curve: latency stays inside the band, error rate stays flat. */
const LATENCY_PATH =
  'M0 46 C 18 42, 30 50, 46 44 S 74 36, 92 42 S 122 50, 140 41 S 170 34, 188 40 S 220 46, 240 38 S 270 34, 300 37'
const ERROR_PATH =
  'M0 62 C 30 61, 60 63, 90 62 S 150 61, 180 62 S 240 63, 300 61'

function RolloutGuardVisual() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const steps = [
    { stable: 90, canary: 10 },
    { stable: 75, canary: 25 },
    { stable: 50, canary: 50 },
    { stable: 75, canary: 25 },
  ]

  useEffect(() => {
    if (reduce) {
      setStep(1)
      return
    }
    const id = window.setInterval(() => setStep((s) => (s + 1) % steps.length), 2400)
    return () => window.clearInterval(id)
  }, [reduce, steps.length])

  const { stable, canary } = steps[step]

  return (
    <div className={FRAME} aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:18px_18px]" />

      <div className="relative flex h-full flex-col p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <WindowDots />
            <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              rolloutguard / canary analysis
            </span>
          </div>
          <motion.span
            animate={reduce ? undefined : { opacity: [1, 0.55, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-1 rounded-full border border-[#34d399]/35 bg-[#34d399]/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#34d399]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
            PASS · p=0.41
          </motion.span>
        </div>

        {/* Traffic split */}
        <div className="mt-2.5">
          <div className="flex items-center justify-between font-mono text-[9px]">
            <span className="text-zinc-400">
              v1.1 stable <span className="text-[#e4e0d5]">{stable}%</span>
            </span>
            <span className="text-[#e8914f]">
              v1.2 canary <span className="font-semibold">{canary}%</span>
            </span>
          </div>
          <div className="mt-1 flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full bg-[#8c96a5]"
              animate={{ width: `${stable}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            />
            <motion.div
              className="h-full bg-[#d97736]"
              animate={{ width: `${canary}%` }}
              transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            />
          </div>
        </div>

        {/* SLO curves */}
        <div className="relative mt-2 min-h-0 flex-1">
          <svg viewBox="0 0 300 80" preserveAspectRatio="none" className="h-full w-full">
            <line x1="0" y1="20" x2="300" y2="20" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
            <line x1="0" y1="70" x2="300" y2="70" stroke="rgba(255,255,255,0.06)" />
            <motion.path
              d={LATENCY_PATH}
              fill="none"
              stroke="#e8914f"
              strokeWidth="1.8"
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
            <motion.path
              d={ERROR_PATH}
              fill="none"
              stroke="#4ea885"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, delay: 0.3, ease: 'easeInOut' }}
            />
          </svg>
          {!reduce && (
            <motion.div
              className="pointer-events-none absolute inset-y-0 w-px bg-[#e4e0d5]/35"
              animate={{ left: ['0%', '100%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            />
          )}
          <span className="absolute left-1 top-0 font-mono text-[8px] text-zinc-600">SLO threshold</span>
        </div>

        <div className="mt-1.5 flex items-center justify-between border-t border-white/8 pt-1.5 font-mono text-[9px]">
          <div className="flex items-center gap-2.5 text-zinc-500">
            <span className="inline-flex items-center gap-1">
              <span className="h-1 w-2.5 rounded-full bg-[#e8914f]" /> p99 latency
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1 w-2.5 rounded-full bg-[#4ea885]" /> error rate
            </span>
          </div>
          <span className="text-zinc-400">
            <span className="font-semibold text-[#f5f4ef]">351.2/s</span> reconciles
          </span>
        </div>
      </div>
    </div>
  )
}

const TERMINAL_LINES = [
  { prompt: '$', text: 'kubectl copilot diagnose api-7d9f', tone: 'cmd' },
  { prompt: '!', text: 'ALERT PodCrashLoopBackOff  api-7d9f  restarts=7', tone: 'alert' },
  { prompt: '>', text: 'DIAGNOSE Cited runbook #14 (17/17)', tone: 'info' },
  { prompt: '>', text: 'PLAN Roll back deployment/api to revision 41', tone: 'info' },
] as const

function KubeCopilotVisual() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(reduce ? TERMINAL_LINES.length : 0)
  const [approved, setApproved] = useState(Boolean(reduce))

  useEffect(() => {
    if (reduce) return
    let timers: number[] = []
    const run = () => {
      timers.forEach((t) => window.clearTimeout(t))
      timers = []
      setVisible(0)
      setApproved(false)
      TERMINAL_LINES.forEach((_, i) => {
        timers.push(window.setTimeout(() => setVisible(i + 1), 500 + i * 750))
      })
      timers.push(window.setTimeout(() => setApproved(true), 500 + TERMINAL_LINES.length * 750 + 500))
      timers.push(window.setTimeout(run, 500 + TERMINAL_LINES.length * 750 + 4200))
    }
    run()
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [reduce])

  const showApproval = visible >= TERMINAL_LINES.length

  return (
    <div className={FRAME} aria-hidden="true">
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/8 bg-[#111114] px-3 py-1.5">
          <div className="flex items-center gap-2">
            <WindowDots />
            <span className="font-mono text-[9px] text-zinc-500">kube-copilot · incident console</span>
          </div>
          <span className="font-mono text-[9px] text-zinc-500">ns/prod</span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-1.5 px-3 py-2.5 font-mono text-[10px] leading-snug">
          {TERMINAL_LINES.map((line, i) => (
            <motion.div
              key={line.text}
              initial={false}
              animate={{ opacity: i < visible ? 1 : 0, x: i < visible ? 0 : -4 }}
              transition={{ duration: 0.25 }}
              className="flex gap-2 whitespace-nowrap"
            >
              <span
                className={
                  line.tone === 'alert'
                    ? 'text-[#c45b3e]'
                    : line.tone === 'cmd'
                      ? 'text-[#4ea885]'
                      : 'text-[#d97736]'
                }
              >
                {line.prompt}
              </span>
              <span
                className={
                  line.tone === 'alert'
                    ? 'text-[#e7a08c]'
                    : line.tone === 'cmd'
                      ? 'text-zinc-300'
                      : 'text-zinc-400'
                }
              >
                {line.text}
                {i === visible - 1 && !showApproval && !reduce && (
                  <motion.span
                    className="ml-0.5 inline-block h-[10px] w-[5px] translate-y-[1px] bg-[#e4e0d5]/70"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  />
                )}
              </span>
            </motion.div>
          ))}

          <motion.div
            initial={false}
            animate={{ opacity: showApproval ? 1 : 0, y: showApproval ? 0 : 6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="mt-auto flex items-center justify-between gap-2 rounded-md border border-white/10 bg-[#111114] px-2 py-1.5"
          >
            <span className="text-[9px] text-zinc-500">Human approval required</span>
            <motion.span
              animate={
                approved
                  ? { backgroundColor: 'rgba(52,211,153,0.14)', borderColor: 'rgba(52,211,153,0.45)', color: '#34d399' }
                  : { backgroundColor: 'rgba(217,119,54,0.12)', borderColor: 'rgba(217,119,54,0.5)', color: '#e8914f' }
              }
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[9px] font-semibold"
            >
              {approved ? 'ROLLBACK APPROVED' : 'APPROVE ROLLBACK'}
              <span className="rounded-sm border border-current/40 px-1 text-[8px]">{approved ? 'DONE' : 'OK'}</span>
            </motion.span>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export function ProjectCardVisual({ projectId }: { projectId: string }) {
  if (projectId === 'rolloutguard') return <RolloutGuardVisual />
  if (projectId === 'kube-copilot') return <KubeCopilotVisual />
  return null
}
