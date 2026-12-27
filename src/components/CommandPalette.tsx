import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  CornerDownLeft,
  FolderGit2,
  GitPullRequest,
  Layers,
  Search,
  Briefcase,
} from 'lucide-react'
import { OPEN_SOURCE_REPOS, PROFILE, PROJECTS, type OpenSourceRepo, type ProjectItem } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export type PaletteSection = 'projects' | 'open-source' | 'freelance' | 'stack'

interface CommandItem {
  id: string
  group: 'Sections' | 'Projects' | 'Open Source' | 'Profiles'
  label: string
  hint?: string
  keywords: string
  icon: React.ReactNode
  external?: boolean
  run: () => void
}

export interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onGoToSection: (section: PaletteSection) => void
  onOpenProject: (project: ProjectItem) => void
  onSelectRepo: (repo: OpenSourceRepo) => void
}

export function CommandPalette({ open, onClose, onGoToSection, onOpenProject, onSelectRepo }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const items = useMemo<CommandItem[]>(() => {
    const sections: { id: PaletteSection; label: string; icon: React.ReactNode }[] = [
      { id: 'projects', label: 'Projects', icon: <FolderGit2 className="h-4 w-4" /> },
      { id: 'open-source', label: 'Open Source', icon: <GitPullRequest className="h-4 w-4" /> },
      { id: 'freelance', label: 'Freelance', icon: <Briefcase className="h-4 w-4" /> },
      { id: 'stack', label: 'Stack', icon: <Layers className="h-4 w-4" /> },
    ]
    const profiles = [
      { label: 'GitHub', url: PROFILE.links.github, icon: <GithubIcon className="h-4 w-4" /> },
      { label: 'LinkedIn', url: PROFILE.links.linkedin, icon: <LinkedinIcon className="h-4 w-4" /> },
      { label: 'LeetCode', url: PROFILE.links.leetcode, icon: <Code2 className="h-4 w-4" /> },
      { label: 'CodeChef', url: PROFILE.links.codechef, icon: <Code2 className="h-4 w-4" /> },
    ]
    return [
      ...sections.map<CommandItem>((s) => ({
        id: `section-${s.id}`,
        group: 'Sections',
        label: s.label,
        hint: 'Jump to section',
        keywords: `section ${s.label}`,
        icon: s.icon,
        run: () => onGoToSection(s.id),
      })),
      ...PROJECTS.map<CommandItem>((p) => ({
        id: `project-${p.id}`,
        group: 'Projects',
        label: p.name,
        hint: p.badge,
        keywords: `project ${p.name} ${p.tagline} ${p.stack.join(' ')}`,
        icon: <FolderGit2 className="h-4 w-4" />,
        run: () => onOpenProject(p),
      })),
      ...OPEN_SOURCE_REPOS.map<CommandItem>((r) => ({
        id: `repo-${r.repo}`,
        group: 'Open Source',
        label: r.repo,
        hint: `${r.prCount} merged ${r.prCount === 1 ? 'PR' : 'PRs'} · ${r.language}`,
        keywords: `repo ${r.repo} ${r.name} ${r.org} ${r.language} ${r.prs.map((pr) => pr.title).join(' ')}`,
        icon: <GitPullRequest className="h-4 w-4" />,
        run: () => onSelectRepo(r),
      })),
      ...profiles.map<CommandItem>((p) => ({
        id: `profile-${p.label}`,
        group: 'Profiles',
        label: p.label,
        hint: p.url.replace(/^https:\/\/(www\.)?/, ''),
        keywords: `profile ${p.label}`,
        icon: p.icon,
        external: true,
        run: () => window.open(p.url, '_blank', 'noopener,noreferrer'),
      })),
    ]
  }, [onGoToSection, onOpenProject, onSelectRepo])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    const terms = q.split(/\s+/)
    return items.filter((item) => {
      const hay = `${item.label} ${item.hint ?? ''} ${item.keywords}`.toLowerCase()
      return terms.every((t) => hay.includes(t))
    })
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setCursor(0)
      const t = window.setTimeout(() => inputRef.current?.focus(), 30)
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        window.clearTimeout(t)
        document.body.style.overflow = prev
      }
    }
  }, [open])

  useEffect(() => {
    setCursor(0)
  }, [query])

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${cursor}"]`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [cursor])

  const choose = (item: CommandItem | undefined) => {
    if (!item) return
    onClose()
    // Let the palette unmount before scrolling or opening a modal.
    window.setTimeout(() => item.run(), 40)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor((c) => (results.length ? (c + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor((c) => (results.length ? (c - 1 + results.length) % results.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      choose(results[cursor])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'Tab') {
      e.preventDefault()
    }
  }

  let lastGroup = ''

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onMouseDown={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/12 bg-[#111114] shadow-2xl shadow-black/60"
          >
            <div className="flex items-center gap-3 border-b border-white/8 px-4">
              <Search className="h-4 w-4 shrink-0 text-zinc-500" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, repos, profiles..."
                className="w-full bg-transparent py-3.5 text-sm text-[#f5f4ef] placeholder:text-zinc-500 focus:outline-none"
                aria-label="Search commands"
                autoComplete="off"
                spellCheck={false}
              />
              <kbd className="rounded border border-white/12 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">Esc</kbd>
            </div>

            <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2" role="listbox">
              {results.map((item, i) => {
                const showGroup = item.group !== lastGroup
                lastGroup = item.group
                const selected = i === cursor
                return (
                  <div key={item.id}>
                    {showGroup && (
                      <div className="px-2.5 pb-1 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {item.group}
                      </div>
                    )}
                    <button
                      type="button"
                      data-index={i}
                      role="option"
                      aria-selected={selected}
                      onMouseMove={() => setCursor(i)}
                      onClick={() => choose(item)}
                      className={`relative flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-150 ${
                        selected ? 'text-[#f5f4ef]' : 'text-zinc-300'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="paletteCursor"
                          transition={{ type: 'spring', stiffness: 600, damping: 42 }}
                          className="absolute inset-0 rounded-lg border border-[#d97736]/30 bg-[#d97736]/10"
                        />
                      )}
                      <span className={`relative z-10 ${selected ? 'text-[#e8914f]' : 'text-zinc-500'}`}>{item.icon}</span>
                      <span className="relative z-10 min-w-0 flex-1 truncate text-sm">{item.label}</span>
                      {item.hint && (
                        <span className="relative z-10 hidden max-w-[45%] truncate font-mono text-[11px] text-zinc-500 sm:block">
                          {item.hint}
                        </span>
                      )}
                      {item.external ? (
                        <ArrowUpRight className="relative z-10 h-3.5 w-3.5 text-zinc-500" />
                      ) : (
                        selected && <CornerDownLeft className="relative z-10 h-3.5 w-3.5 text-zinc-500" />
                      )}
                    </button>
                  </div>
                )
              })}
              {results.length === 0 && (
                <div className="px-3 py-8 text-center text-sm text-zinc-500">No matches for "{query}".</div>
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-white/8 px-4 py-2 font-mono text-[10px] text-zinc-500">
              <span>↑ ↓ navigate</span>
              <span>↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
