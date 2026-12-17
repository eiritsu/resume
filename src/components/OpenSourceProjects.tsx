import { useState } from 'react'
import { ArrowUpRight, GitBranch, Star } from 'lucide-react'
import { openSourceProjects } from '../data/resumeData'

const filters = ['全部', 'TypeScript', 'Python', 'JavaScript'] as const

export function OpenSourceProjects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('全部')

  const visible =
    filter === '全部'
      ? openSourceProjects
      : openSourceProjects.filter((p) => p.language.toLowerCase().includes(filter.toLowerCase()))

  return (
    <section id="opensource" className="py-20 sm:py-24 border-b border-[var(--border-rule)]">
      <div className="editorial-container">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 mb-12 border-b border-[var(--border-strong)] items-end">
          <div className="lg:col-span-5">
            <span className="mono-meta text-[var(--accent-signal)]">02 // OPEN SOURCE EXHIBITION</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] mt-2 tracking-tight">
              开源项目与生态共建
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
              围绕 Agent Harness 微内核、插件生态、会话记忆知识库与浏览器控制协议的公开代码实践。
            </p>
            <div className="flex flex-wrap border border-[var(--border-rule)] bg-[var(--bg-plate)] shrink-0">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors border-r last:border-r-0 border-[var(--border-rule)] ${
                    filter === item
                      ? 'bg-[var(--text-primary)] text-[var(--bg-page)] font-semibold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Catalogue Rows: Designers.org Asymmetric 12-Col Spread */}
        <div className="divide-y divide-[var(--border-rule)] border-b border-[var(--border-rule)]">
          {visible.map((proj) => (
            <article
              key={proj.id}
              className="py-10 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              {/* Left 4-col Specimen Metadata Rail */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-signal)]">
                      {proj.index}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {proj.updatedAt}
                    </span>
                    {proj.stars ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                        <Star className="w-3 h-3 text-[var(--accent-signal)]" />
                        {proj.stars}
                      </span>
                    ) : null}
                  </div>

                  <div className="font-mono text-xs text-[var(--text-secondary)] mb-4">
                    {proj.language}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 border border-[var(--border-rule)] text-[var(--text-secondary)] bg-[var(--bg-plate)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {proj.repoUrl ? (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-signal)] border-b border-[var(--border-strong)] hover:border-[var(--accent-signal)] pb-0.5 transition-colors"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : proj.badgeLabel ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] border-b border-[var(--border-rule)] pb-0.5">
                      <GitBranch className="w-3.5 h-3.5 text-[var(--accent-signal)]" />
                      <span>{proj.badgeLabel}</span>
                    </span>
                  ) : null}

                  {proj.secondaryRepoUrl && (
                    <a
                      href={proj.secondaryRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] border-b border-[var(--border-rule)] pb-0.5 transition-colors"
                    >
                      <span>{proj.secondaryRepoLabel || 'Related Repo'}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right 8-col Editorial Case Narrative */}
              <div className="lg:col-span-8">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {proj.name}
                </h3>
                <p className="text-sm font-medium text-[var(--accent-signal)] mt-1 mb-4">
                  {proj.subtitle}
                </p>

                <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.72] mb-5">
                  {proj.thesis}
                </p>

                <ul className="space-y-2 mb-5">
                  {proj.architecturePoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="relative pl-4 text-sm text-[var(--text-secondary)] leading-[1.65]"
                    >
                      <span className="absolute left-0 top-[9px] w-1.5 h-[1.5px] bg-[var(--accent-signal)]" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-[var(--border-rule)]">
                  <span className="mono-meta text-[10px]">DELIVERABLES</span>
                  {proj.deliverables.map((d) => (
                    <span key={d} className="font-mono text-xs text-[var(--text-primary)]">
                      — {d}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
