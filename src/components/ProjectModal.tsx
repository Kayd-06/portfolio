import { useEffect, useState } from 'react'
import { X, ArrowUpRight, Tag, Globe } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import type { ProjectItem } from '../data/portfolio'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgIdx, setImgIdx] = useState(0)

  useEffect(() => {
    setImgIdx(0)
  }, [project])

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111114] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-full border border-[#d97736]/35 bg-[#d97736]/10 px-3 py-1 font-mono text-xs text-[#e8914f]">
              {project.badge}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#f5f4ef] sm:text-3xl">
              {project.name}
            </h3>
            <p className="mt-1.5 text-sm text-zinc-400">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 p-2 text-zinc-400 transition hover:border-white/25 hover:text-white"
            aria-label="Close project details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {project.images && project.images.length > 0 && (
          <div className="mt-6">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#09090b]">
              <img
                src={project.images[imgIdx]}
                alt={`${project.name} interface preview`}
                className="aspect-video w-full object-cover"
              />
            </div>
            {project.images.length > 1 && (
              <div className="mt-2.5 flex gap-2">
                {project.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImgIdx(i)}
                    className={`rounded-md border px-3 py-1 font-mono text-xs transition ${
                      i === imgIdx
                        ? 'border-[#d97736] bg-[#d97736]/15 text-[#f5f4ef]'
                        : 'border-white/10 text-zinc-400 hover:border-white/25'
                    }`}
                  >
                    View {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <p className="mt-6 text-sm leading-relaxed text-zinc-300">{project.description}</p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-white/10 bg-[#09090b] p-3.5">
              <div className="font-mono text-xs text-zinc-500">{m.label}</div>
              <div className="mt-1 font-display text-lg font-semibold text-[#f5f4ef]">{m.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h4 className="font-mono text-xs uppercase tracking-widest text-zinc-400">Engineering Highlights</h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d97736]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#f5f4ef] px-4 py-2 text-sm font-medium text-[#09090b] transition hover:bg-white"
          >
            <GithubIcon className="h-4 w-4" />
            Source on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#d97736]/50 bg-[#d97736]/15 px-4 py-2 text-sm font-medium text-[#f5f4ef] transition hover:bg-[#d97736]/25"
            >
              <Globe className="h-4 w-4 text-[#e8914f]" />
              Live App
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.releaseUrl && (
            <a
              href={project.releaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-white/30"
            >
              <Tag className="h-4 w-4 text-[#d97736]" />
              Release Notes
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
