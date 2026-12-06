import { careerTimeline } from '../data/resumeData'

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-[var(--border-rule)]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 mb-10 border-b border-[var(--border-strong)] items-end">
          <div className="lg:col-span-5">
            <span className="mono-meta text-[var(--accent-signal)]">04 // CAREER TRAJECTORY</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] mt-2 tracking-tight">
              工作履历与管理跨度
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm text-[var(--text-secondary)] max-w-xl leading-relaxed">
              从千人规模集团 IT 主管到 AI 平台架构师的演进路径，持续聚焦生产级稳定性、跨系统融合与业务结果交付。
            </p>
          </div>
        </div>

        <div className="divide-y divide-[var(--border-rule)] border-b border-[var(--border-rule)]">
          {careerTimeline.map((item) => (
            <div
              key={item.period}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <div className="lg:col-span-3">
                <div className="font-mono text-xs text-[var(--accent-signal)] tabular-nums mb-1">
                  {item.period}
                </div>
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.organization}
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.role}
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                  {item.scope}
                </p>
              </div>

              <div className="lg:col-span-6">
                <ul className="space-y-1.5">
                  {item.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="relative pl-4 text-sm text-[var(--text-secondary)] leading-[1.6]"
                    >
                      <span className="absolute left-0 top-[9px] w-1.5 h-[1.5px] bg-[var(--text-muted)]" />
                      {hl}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
