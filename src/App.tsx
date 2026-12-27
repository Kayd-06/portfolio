import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  GitPullRequest,
  Globe,
  Layers,
  Search,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import {
  CORE_STACK,
  FREELANCE_PROJECT,
  OPEN_SOURCE_REPOS,
  PROFILE,
  PROJECTS,
  TOTAL_OSS_PRS,
  TOTAL_OSS_REPOS,
  type OpenSourceRepo,
  type ProjectItem,
} from './data/portfolio'
import { HeroScene, type HeroMode } from './components/HeroScene'
import { ScrollBackground3D } from './components/ScrollBackground3D'
import { ScrollReveal3D } from './components/ScrollReveal3D'
import { OpenSourceConstellation } from './components/OpenSourceConstellation'
import { TiltCard } from './components/TiltCard'
import { ProjectModal } from './components/ProjectModal'
import { GithubIcon, LinkedinIcon } from './components/BrandIcons'
import { ProjectCardVisual } from './components/ProjectCardVisuals'
import { AnimatedCounter } from './components/AnimatedCounter'
import { LanguageBreakdown } from './components/LanguageBreakdown'
import { ReleasePipeline } from './components/ReleasePipeline'
import { CommandPalette, type PaletteSection } from './components/CommandPalette'

const HERO_MODES: { id: HeroMode; label: string }[] = [
  { id: 'architecture', label: 'Cluster' },
  { id: 'constellation', label: 'Orbital' },
  { id: 'wireframe', label: 'Wireframe' },
]

const OSS_FILTERS = ['All', 'Go', 'Rust', 'JS/TS', 'Python', 'Other'] as const
type OssFilter = (typeof OSS_FILTERS)[number]

function matchesFilter(repo: OpenSourceRepo, filter: OssFilter) {
  if (filter === 'All') return true
  if (filter === 'JS/TS') return repo.language === 'JavaScript' || repo.language === 'TypeScript'
  if (filter === 'Other') return !['Go', 'Rust', 'JavaScript', 'TypeScript', 'Python'].includes(repo.language)
  return repo.language === filter
}

export default function App() {
  const [heroMode, setHeroMode] = useState<HeroMode>('architecture')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [selectedRepo, setSelectedRepo] = useState<OpenSourceRepo>(OPEN_SOURCE_REPOS[0])
  const [ossFilter, setOssFilter] = useState<OssFilter>('All')
  const [ossQuery, setOssQuery] = useState('')
  const [expandedRepo, setExpandedRepo] = useState<string | null>(OPEN_SOURCE_REPOS[0].repo)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [isMac] = useState(() => typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    // Wait for the palette to unmount and any accordion/filter layout change to settle,
    // otherwise an in-flight smooth scroll can be cancelled and never move.
    window.setTimeout(() => {
      const headerOffset = 72
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }, 320)
  }, [])

  const handlePaletteSection = useCallback(
    (section: PaletteSection) => scrollToId(section),
    [scrollToId],
  )

  const handlePaletteProject = useCallback((project: ProjectItem) => {
    scrollToId('projects')
    setActiveProject(project)
  }, [scrollToId])

  const handlePaletteRepo = useCallback(
    (repo: OpenSourceRepo) => {
      setOssFilter('All')
      setOssQuery('')
      setSelectedRepo(repo)
      setExpandedRepo(repo.repo)
      scrollToId('open-source')
    },
    [scrollToId],
  )

  const { scrollYProgress } = useScroll()
  const scrollBarScale = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
  const heroParallaxY = useTransform(scrollYProgress, [0, 0.28], [0, -48])
  const heroParallaxScale = useTransform(scrollYProgress, [0, 0.28], [1, 0.96])

  const featuredProjects = useMemo(() => PROJECTS.filter((p) => p.featured), [])
  const secondaryProjects = useMemo(() => PROJECTS.filter((p) => !p.featured), [])

  const filteredRepos = useMemo(() => {
    const q = ossQuery.trim().toLowerCase()
    return OPEN_SOURCE_REPOS.filter((r) => {
      if (!matchesFilter(r, ossFilter)) return false
      if (!q) return true
      return (
        r.name.toLowerCase().includes(q) ||
        r.repo.toLowerCase().includes(q) ||
        r.language.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.prs.some((pr) => pr.title.toLowerCase().includes(q))
      )
    })
  }, [ossFilter, ossQuery])

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#f5f4ef] architectural-grid">
      <ScrollBackground3D />
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#09090b]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5 font-display text-sm font-semibold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#d97736]/50 bg-[#d97736]/15 font-mono text-xs text-[#e8914f]">
              KD
            </span>
            <span>{PROFILE.name}</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#projects" className="transition hover:text-[#f5f4ef]">Projects</a>
            <a href="#open-source" className="transition hover:text-[#f5f4ef]">Open Source</a>
            <a href="#freelance" className="transition hover:text-[#f5f4ef]">Freelance</a>
            <a href="#stack" className="transition hover:text-[#f5f4ef]">Stack</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-zinc-400 transition-colors duration-200 hover:border-[#d97736]/60 hover:text-white"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="rounded border border-white/12 bg-[#09090b] px-1.5 py-0.5 text-[10px] text-zinc-400">
                {isMac ? '⌘K' : 'Ctrl K'}
              </kbd>
            </motion.button>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-[#d97736]/60 hover:text-white"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              {PROFILE.handle}
            </a>
          </div>
        </div>
        <motion.div
          style={{ scaleX: scrollBarScale }}
          className="h-[2px] w-full origin-left bg-[#d97736]"
        />
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero Section */}
        <section className="grid items-center gap-10 pb-16 pt-12 lg:grid-cols-12 lg:pb-24 lg:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#111114] px-3.5 py-1.5 font-mono text-xs text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-[#34d399]" />
              {PROFILE.role}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#f5f4ef] sm:text-5xl lg:text-[56px]">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
              {PROFILE.subcopy}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#f5f4ef] px-5 py-2.5 text-sm font-medium text-[#09090b] transition-colors duration-200 hover:bg-white"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href="#open-source"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111114] px-5 py-2.5 text-sm font-medium text-[#f5f4ef] transition-colors duration-200 hover:border-[#d97736]/60"
              >
                <GitPullRequest className="h-4 w-4 text-[#d97736]" />
                {TOTAL_OSS_PRS} Merged OSS PRs
              </motion.a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 px-4 py-2.5 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </div>

            {/* Verified Metrics Bar */}
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/8 pt-7 sm:grid-cols-4">
              <div>
                <div className="font-display text-2xl font-bold text-[#f5f4ef]"><AnimatedCounter value={TOTAL_OSS_PRS} /></div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">Merged OSS PRs</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#f5f4ef]"><AnimatedCounter value={TOTAL_OSS_REPOS} delay={0.08} /></div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">Open-Source Repos</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#f5f4ef]"><AnimatedCounter value={PROJECTS.length} delay={0.16} /></div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">Personal Projects</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#d97736]"><AnimatedCounter value={23} delay={0.24} /></div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">Freelance PRs</div>
              </div>
            </div>
          </motion.div>

          {/* Interactive 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            style={{ y: heroParallaxY, scale: heroParallaxScale }}
            className="lg:col-span-6"
          >
            <div className="relative h-[400px] sm:h-[470px]">
              <HeroScene mode={heroMode} />

              <div className="absolute left-1 top-1 z-10 flex items-center gap-1 rounded-lg border border-white/10 bg-[#09090b]/85 p-1 backdrop-blur sm:left-3.5 sm:top-3.5">
                {HERO_MODES.map((m) => (
                  <motion.button
                    key={m.id}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setHeroMode(m.id)}
                    className={`relative rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors duration-200 ${
                      heroMode === m.id
                        ? 'font-semibold text-[#09090b]'
                        : 'text-zinc-400 hover:text-[#f5f4ef]'
                    }`}
                  >
                    {heroMode === m.id && (
                      <motion.span
                        layoutId="heroModePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-[#d97736]"
                      />
                    )}
                    <span className="relative z-10">{m.label}</span>
                  </motion.button>
                ))}
              </div>

              <div className="pointer-events-none absolute bottom-1 right-1 z-10 rounded-md border border-white/10 bg-[#09090b]/85 px-2.5 py-1 font-mono text-[11px] text-zinc-400 backdrop-blur sm:bottom-3.5 sm:right-3.5">
                Drag to rotate 3D sculpture
              </div>
            </div>
          </motion.div>
        </section>

        {/* Flagship Projects */}
        <section id="projects" className="border-t border-white/8 py-16 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#d97736]">01 / Selected Work</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Projects Built & Shipped
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Click any card to inspect architecture notes, verified benchmarks, and live previews.
            </p>
          </div>

          {/* Featured 3D Tilt Cards */}
          <ScrollReveal3D>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard
                  onClick={() => setActiveProject(project)}
                  className="flex h-full cursor-pointer flex-col p-6"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#d97736]/35 bg-[#d97736]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#e8914f]">
                          {project.badge}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-[#f5f4ef]">{project.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>

                      <ProjectCardVisual projectId={project.id} />

                      {project.images && project.images[0] && (
                        <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#09090b]">
                          <img
                            src={project.images[0]}
                            alt={`${project.name} preview`}
                            className="aspect-video w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}

                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="min-w-0 rounded-lg border border-white/8 bg-[#09090b]/90 px-1.5 py-2.5">
                            <div className="whitespace-nowrap font-mono text-[10px] text-zinc-500">{m.label}</div>
                            <div className="mt-0.5 whitespace-nowrap font-mono text-[10px] font-semibold tracking-tight text-[#f5f4ef] xl:text-xs xl:tracking-normal">{m.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/10 bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 5 && (
                          <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                            +{project.stack.length - 5}
                          </span>
                        )}
                      </div>

                      <div className="mt-5 flex items-center gap-4 border-t border-white/8 pt-4 font-mono text-xs">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-zinc-300 transition hover:text-[#e8914f]"
                        >
                          <GithubIcon className="h-3.5 w-3.5" /> GitHub
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[#e8914f] transition hover:underline"
                          >
                            <Globe className="h-3.5 w-3.5" /> Live
                          </a>
                        )}
                        <span className="ml-auto text-zinc-500">Details</span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          </ScrollReveal3D>

          {/* More Engineering Projects */}
          <div className="mt-12">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">More Projects</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {secondaryProjects.map((project) => (
                <TiltCard
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className="cursor-pointer p-5"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-[#d97736]">{project.badge}</span>
                        <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                      </div>
                      <h4 className="mt-2 font-display text-lg font-semibold text-[#f5f4ef]">{project.name}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/8 bg-[#09090b] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* Open Source Section with Interactive 3D Constellation */}
        <section id="open-source" className="border-t border-white/8 py-16 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#d97736]">02 / Open Source</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {TOTAL_OSS_PRS} Merged PRs Across {TOTAL_OSS_REPOS} Repositories
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Every merged open-source contribution so far, from CNCF cloud-native projects in Go to Rust systems, OpenStreetMap, and Python libraries.
            </p>
          </div>

          <ScrollReveal3D>
            <LanguageBreakdown repos={OPEN_SOURCE_REPOS} />
          </ScrollReveal3D>

          {/* 3D Orbital Constellation + Live Inspector */}
          <ScrollReveal3D>
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <OpenSourceConstellation
                repos={OPEN_SOURCE_REPOS}
                selectedRepo={selectedRepo}
                onSelect={(repo) => {
                  setSelectedRepo(repo)
                  setExpandedRepo(repo.repo)
                }}
              />
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111114] p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#d97736]/35 bg-[#d97736]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#e8914f]">
                    {selectedRepo.org} / {selectedRepo.language}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    {selectedRepo.prCount} merged {selectedRepo.prCount === 1 ? 'PR' : 'PRs'}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-[#f5f4ef]">{selectedRepo.name}</h3>
                <a
                  href={selectedRepo.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition hover:text-[#e8914f]"
                >
                  {selectedRepo.repo}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">{selectedRepo.summary}</p>

                <div className="mt-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Merged Pull Requests
                  </div>
                  <div className="mt-2.5 max-h-[210px] space-y-2 overflow-y-auto pr-1">
                    {selectedRepo.prs.map((pr) => (
                      <a
                        key={pr.number}
                        href={pr.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start justify-between gap-3 rounded-lg border border-white/8 bg-[#09090b] p-2.5 transition hover:border-[#d97736]/45"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-xs text-[#d97736]">#{pr.number}</span>{' '}
                          <span className="text-xs text-zinc-300 group-hover:text-white">{pr.title}</span>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-[#e8914f]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          </ScrollReveal3D>

          {/* Filterable Complete Open-Source Ledger */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#111114] p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {OSS_FILTERS.map((f) => (
                  <motion.button
                    key={f}
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setOssFilter(f)}
                    className={`relative rounded-lg px-3 py-1.5 font-mono text-xs transition-colors duration-200 ${
                      ossFilter === f
                        ? 'font-semibold text-[#09090b]'
                        : 'border border-white/10 bg-[#09090b] text-zinc-400 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {ossFilter === f && (
                      <motion.span
                        layoutId="ossFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#d97736]"
                      />
                    )}
                    <span className="relative z-10">{f}</span>
                  </motion.button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  value={ossQuery}
                  onChange={(e) => setOssQuery(e.target.value)}
                  placeholder="Search repos or PRs..."
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] py-1.5 pl-9 pr-3 text-sm text-[#f5f4ef] placeholder:text-zinc-500 focus:border-[#d97736] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 divide-y divide-white/8">
              {filteredRepos.map((repo) => {
                const isOpen = expandedRepo === repo.repo
                return (
                  <div key={repo.repo} className="py-3.5 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRepo(repo)
                          setExpandedRepo(isOpen ? null : repo.repo)
                        }}
                        className="flex flex-1 items-center gap-3 text-left"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#09090b] font-mono text-xs text-[#d97736]">
                          {repo.prCount}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-base font-semibold text-[#f5f4ef]">
                              {repo.name}
                            </span>
                            <span className="font-mono text-xs text-zinc-500">{repo.repo}</span>
                            <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                              {repo.language}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-zinc-400">{repo.summary}</p>
                        </div>
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={repo.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-md border border-white/10 p-1.5 text-zinc-400 transition hover:border-white/25 hover:text-white"
                          aria-label={`Open ${repo.repo} on GitHub`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setExpandedRepo(isOpen ? null : repo.repo)}
                          className="rounded-md border border-white/10 p-1.5 text-zinc-400 transition-colors duration-200 hover:border-white/25 hover:text-white"
                          aria-label={`Toggle PR list for ${repo.name}`}
                        >
                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </motion.div>
                        </motion.button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key={`prs-${repo.repo}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 grid gap-2 pl-10 sm:grid-cols-2">
                            {repo.prs.map((pr) => (
                              <motion.a
                                key={pr.number}
                                whileHover={{ y: -1 }}
                                whileTap={{ scale: 0.985 }}
                                href={pr.url}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-start justify-between gap-2 rounded-lg border border-white/8 bg-[#09090b] px-3 py-2 text-xs transition-colors duration-200 hover:border-[#d97736]/45"
                              >
                                <div>
                                  <span className="font-mono text-[#d97736]">#{pr.number}</span>{' '}
                                  <span className="text-zinc-300">{pr.title}</span>
                                </div>
                                <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500" />
                              </motion.a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}

              {filteredRepos.length === 0 && (
                <div className="py-8 text-center text-sm text-zinc-500">
                  No matching repositories found. Try clearing the search filter.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Freelance Engineering Case Study */}
        <section id="freelance" className="border-t border-white/8 py-16 lg:py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-[#d97736]">03 / Freelance Engineering</p>
          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {FREELANCE_PROJECT.name}
              </h2>
              <p className="mt-1 font-mono text-xs text-zinc-400">
                {FREELANCE_PROJECT.role} / {FREELANCE_PROJECT.period}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={FREELANCE_PROJECT.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#f5f4ef] px-4 py-2 text-sm font-medium text-[#09090b] transition hover:bg-white"
              >
                <Globe className="h-4 w-4" />
                Live App
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={FREELANCE_PROJECT.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#111114] px-4 py-2 text-sm font-medium text-[#f5f4ef] transition hover:border-[#d97736]/60"
              >
                <GithubIcon className="h-4 w-4" />
                Repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <ScrollReveal3D>
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-sm p-6 sm:p-8">
            <p className="max-w-3xl text-base leading-relaxed text-zinc-300">
              {FREELANCE_PROJECT.tagline}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FREELANCE_PROJECT.stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-white/8 bg-[#09090b] p-4">
                  <div className="font-display text-2xl font-bold text-[#e8914f]">{s.value}</div>
                  <div className="mt-1 font-mono text-[11px] text-zinc-400">{s.label}</div>
                </div>
              ))}
            </div>

            <ReleasePipeline />

            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {FREELANCE_PROJECT.highlights.map((h) => (
                <div key={h.title} className="rounded-xl border border-white/8 bg-[#09090b]/80 p-5">
                  <div className="flex items-center gap-2 font-display text-base font-semibold text-[#f5f4ef]">
                    <ShieldCheck className="h-4 w-4 text-[#d97736]" />
                    {h.title}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{h.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/8 pt-5">
              {FREELANCE_PROJECT.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          </ScrollReveal3D>
        </section>

        {/* Technical Stack */}
        <section id="stack" className="border-t border-white/8 py-16 lg:py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-[#d97736]">04 / Technical Stack</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Tools & Systems I Work With
          </h2>

          <ScrollReveal3D>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_STACK.map((group) => (
              <div key={group.group} className="rounded-2xl border border-white/10 bg-[#111114] p-5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#e8914f]">
                  {group.group === 'Languages' && <Code2 className="h-4 w-4" />}
                  {group.group === 'Cloud Native & Infra' && <Layers className="h-4 w-4" />}
                  {group.group === 'AI & Data Systems' && <Terminal className="h-4 w-4" />}
                  {group.group === 'Full-Stack Web' && <Globe className="h-4 w-4" />}
                  {group.group}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/8 bg-[#09090b] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          </ScrollReveal3D>
        </section>

        {/* Footer / Connect */}
        <footer className="border-t border-white/8 py-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-display text-lg font-semibold text-[#f5f4ef]">{PROFILE.name}</div>
              <p className="mt-1 text-sm text-zinc-500">
                Open to engineering roles, internships, and open-source collaborations worldwide.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 font-mono text-xs">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#111114] px-3.5 py-2 text-zinc-200 transition hover:border-[#d97736]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#111114] px-3.5 py-2 text-zinc-200 transition hover:border-[#d97736]"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#111114] px-3.5 py-2 text-zinc-200 transition hover:border-[#d97736]"
              >
                LeetCode <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.links.codechef}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#111114] px-3.5 py-2 text-zinc-200 transition hover:border-[#d97736]"
              >
                CodeChef <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </footer>
      </main>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onGoToSection={handlePaletteSection}
        onOpenProject={handlePaletteProject}
        onSelectRepo={handlePaletteRepo}
      />
    </div>
  )
}
