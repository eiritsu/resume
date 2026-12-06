import { skillColumns } from '../data/resumeData'

export function Skills() {
  return (
    <section id="capabilities" className="py-20 sm:py-24 border-b border-[var(--border-rule)]">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 mb-12 border-b border-[var(--border-strong)] items-end">
          <div className="lg:col-span-5">
            <span className="mono-meta text-[var(--accent-signal)]">05 // TECHNICAL MATRIX</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] mt-2 tracking-tight">
              核心技术与工程能力
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm text-[var(--text-secondary)] max-w-xl leading-relaxed">
              覆盖上层 Agent 编排协议、网关身份治理、GPU 推理底座以及企业级网络安全合规全链路。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border-rule)]">
          {skillColumns.map((col) => (
            <div
              key={col.index}
              className="p-6 border-r border-b border-[var(--border-rule)] bg-[var(--bg-plate)]/40"
            >
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-[var(--border-rule)]">
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  {col.title}
                </span>
                <span className="font-mono text-[11px] text-[var(--accent-signal)]">
                  {col.index}
                </span>
              </div>

              <ul className="space-y-3">
                {col.items.map((item, i) => (
                  <li
                    key={i}
                    className="relative pl-3.5 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-[1.6]"
                  >
                    <span className="absolute left-0 top-[8px] w-1 h-1 bg-[var(--text-muted)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
