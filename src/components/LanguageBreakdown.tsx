import { useMemo } from 'react'
import { motion } from 'framer-motion'
import type { OpenSourceRepo } from '../data/portfolio'

const GROUPS = [
  { key: 'Go', color: '#d97736', match: (l: string) => l === 'Go' },
  { key: 'Rust', color: '#c45b3e', match: (l: string) => l === 'Rust' },
  { key: 'JS/TS', color: '#e4e0d5', match: (l: string) => l === 'JavaScript' || l === 'TypeScript' },
  { key: 'Python', color: '#4ea885', match: (l: string) => l === 'Python' },
  {
    key: 'Other',
    color: '#8c96a5',
    match: (l: string) => !['Go', 'Rust', 'JavaScript', 'TypeScript', 'Python'].includes(l),
  },
]

export function LanguageBreakdown({ repos }: { repos: OpenSourceRepo[] }) {
  const rows = useMemo(() => {
    const total = repos.reduce((acc, r) => acc + r.prCount, 0) || 1
    return GROUPS.map((g) => {
      const count = repos.filter((r) => g.match(r.language)).reduce((acc, r) => acc + r.prCount, 0)
      return { ...g, count, pct: (count / total) * 100 }
    }).filter((g) => g.count > 0)
  }, [repos])

  const total = rows.reduce((acc, r) => acc + r.count, 0)

  return (
    <div className="mt-10 rounded-2xl border border-white/10 bg-[#111114]/85 p-5 backdrop-blur-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Merged PRs by Language</div>
        <div className="font-mono text-[11px] text-zinc-500">{total} merged PRs</div>
      </div>

      <div className="mt-4 flex h-2.5 w-full gap-[3px] overflow-hidden rounded-full">
        {rows.map((r, i) => (
          <motion.div
            key={r.key}
            title={`${r.key}: ${r.count} merged PRs`}
            className="h-full rounded-full"
            style={{ backgroundColor: r.color }}
            initial={{ width: 0, opacity: 0.4 }}
            whileInView={{ width: `${r.pct}%`, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {rows.map((r) => (
          <div key={r.key} className="flex items-center gap-2 font-mono text-xs">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: r.color }} />
            <span className="text-zinc-300">{r.key}</span>
            <span className="text-zinc-500">{r.count}</span>
            <span className="text-zinc-600">{Math.round(r.pct)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
