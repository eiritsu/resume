import { useState } from 'react'
import { enterpriseProjects } from '../data/resumeData'

const domains = ['全部', '平台与双架构', '网关与算力', '业务与基建'] as const

export function EnterpriseProjects() {
  const [activeDomain, setActiveDomain] = useState<(typeof domains)[number]>('全部')

  const visible =
    activeDomain === '全部'
      ? enterpriseProjects
      : enterpriseProjects.filter((p) => p.domain === activeDomain)

  return (
    <section id="enterprise" className="py-20 sm:py-24 border-b border-[var(--border-rule)] bg-[var(--bg-plate)]/45">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 mb-12 border-b border-[var(--border-strong)] items-end">
          <div className="lg:col-span-5">
            <span className="mono-meta text-[var(--accent-signal)]">03 // ENTERPRISE CASE STUDIES</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] mt-2 tracking-tight">
              企业内生产级项目
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
              主导设计的双架构 AI 工作平台、Go 大模型网关、多模态专利工作台、GPU 算力底座与全栈业务闭环。
            </p>
            <div className="flex flex-wrap border border-[var(--border-rule)] bg-[var(--bg-page)] shrink-0">
              {domains.map((dom) => (
                <button
                  key={dom}
                  onClick={() => setActiveDomain(dom)}
                  className={`px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors border-r last:border-r-0 border-[var(--border-rule)] ${
                    activeDomain === dom
                      ? 'bg-[var(--text-primary)] text-[var(--bg-page)] font-semibold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {dom}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Case Study Spreads */}
        <div className="divide-y divide-[var(--border-rule)] border-b border-[var(--border-rule)]">
          {visible.map((proj) => (
            <article
              key={proj.id}
              className="py-10 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              {/* Left 4-col Index & Metadata */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-signal)]">
                    {proj.index}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                    {proj.period}
                  </span>
                </div>

                <div className="text-xs font-medium text-[var(--text-primary)]">
                  {proj.role}
                </div>
                <div className="mono-meta text-[10px]">
                  DOMAIN // {proj.domain}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 border border-[var(--border-rule)] text-[var(--text-secondary)] bg-[var(--bg-page)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right 8-col Case Narrative */}
              <div className="lg:col-span-8">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] mb-4">
                  {proj.title}
                </h3>

                {/* Outcome Callout Strip */}
                <div className="p-4 mb-4 border-l-2 border-[var(--accent-signal)] bg-[var(--bg-page)]">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent-signal)] block mb-1">
                    OUTCOME // 交付成果
                  </span>
                  <p className="text-sm font-medium text-[var(--text-primary)] leading-relaxed">
                    {proj.outcome}
                  </p>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-[1.7] mb-4">
                  <strong className="text-[var(--text-primary)] font-semibold mr-2">背景</strong>
                  {proj.context}
                </p>

                <ul className="space-y-2.5">
                  {proj.architecturePoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="relative pl-4 text-sm text-[var(--text-secondary)] leading-[1.68]"
                    >
                      <span className="absolute left-0 top-[9px] w-1.5 h-[1.5px] bg-[var(--text-primary)]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
