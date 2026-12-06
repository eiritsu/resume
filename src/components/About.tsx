import { architecturalPillars } from '../data/resumeData'

export function About() {
  return (
    <section id="perspective" className="py-20 sm:py-24 border-b border-[var(--border-rule)]">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 mb-12 border-b border-[var(--border-strong)] items-end">
          <div className="lg:col-span-4">
            <span className="mono-meta text-[var(--accent-signal)]">01 // PERSPECTIVE</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] mt-2 tracking-tight">
              架构主张与双轨视野
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              8 年企业级基础设施与系统研发纵深，近 3 年聚焦 AI 平台底座与 Agent 工程落地——不盲从单一框架，坚持用确定性工程边界承接概率性智能能力。
            </p>
          </div>
        </div>

        {/* 2x2 Swiss Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border-rule)]">
          {architecturalPillars.map((pillar) => (
            <article
              key={pillar.numeral}
              className="p-7 sm:p-8 border-r border-b border-[var(--border-rule)] bg-[var(--bg-plate)]/60 hover:bg-[var(--bg-plate)] transition-colors"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif text-2xl italic text-[var(--accent-signal)]">
                  {pillar.numeral}.
                </span>
                <span className="mono-meta text-[10px]">{pillar.code}</span>
              </div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-3 tracking-tight">
                {pillar.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-[1.7]">
                {pillar.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
