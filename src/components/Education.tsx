export function Education() {
  return (
    <section id="background" className="py-20 sm:py-24 border-b border-[var(--border-rule)] bg-[var(--bg-plate)]/45">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 mb-10 border-b border-[var(--border-strong)] items-end">
          <div className="lg:col-span-5">
            <span className="mono-meta text-[var(--accent-signal)]">06 // CREDENTIALS &amp; LANGUAGES</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] mt-2 tracking-tight">
              教育背景与工作语言
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm text-[var(--text-secondary)]">
              计算机科学工程基础 · 跨语种技术文档与协作能力
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border-rule)]">
          <div className="p-7 border-r border-b border-[var(--border-rule)] bg-[var(--bg-page)]">
            <div className="flex items-center justify-between mb-4">
              <span className="mono-meta text-[10px]">ACADEMIC DEGREE</span>
              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">2018 – 2021</span>
            </div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-1">
              西南交通大学
            </h3>
            <div className="text-sm text-[var(--accent-signal)] font-medium mb-3">
              计算机科学与技术 · 本科
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              系统学习计算机体系结构、数据结构与算法、操作系统、计算机网络及数据库系统原理，为企业底层架构与系统开发打下工程基础。
            </p>
          </div>

          <div className="p-7 border-r border-b border-[var(--border-rule)] bg-[var(--bg-page)]">
            <div className="flex items-center justify-between mb-4">
              <span className="mono-meta text-[10px]">WORKING LANGUAGES</span>
              <span className="font-mono text-xs text-[var(--text-muted)]">TRILINGUAL</span>
            </div>
            <div className="divide-y divide-[var(--border-rule)]">
              <div className="py-2.5 first:pt-0 flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">中文</span>
                  <span className="text-xs text-[var(--text-secondary)] ml-3">架构方案撰写与跨部门决策沟通</span>
                </div>
                <span className="font-mono text-[10px] text-[var(--accent-signal)]">NATIVE</span>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">English</span>
                  <span className="text-xs text-[var(--text-secondary)] ml-3">顺畅研读英文技术文档、开源论文与邮件沟通</span>
                </div>
                <span className="font-mono text-[10px] text-[var(--text-primary)]">WORKING</span>
              </div>
              <div className="py-2.5 last:pb-0 flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">日本語</span>
                  <span className="text-xs text-[var(--text-secondary)] ml-3">日常业务交流与工作邮件读写</span>
                </div>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">BASIC</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
