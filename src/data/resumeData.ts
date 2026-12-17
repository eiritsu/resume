export interface OpenSourceProject {
  id: string
  index: string
  name: string
  subtitle: string
  language: string
  updatedAt: string
  repoUrl?: string
  secondaryRepoUrl?: string
  secondaryRepoLabel?: string
  badgeLabel?: string
  stars?: number
  thesis: string
  architecturePoints: string[]
  deliverables: string[]
  tags: string[]
}

export interface EnterpriseProject {
  id: string
  index: string
  domain: '平台与双架构' | '网关与算力' | '业务与基建'
  title: string
  period: string
  role: string
  outcome: string
  context: string
  architecturePoints: string[]
  tags: string[]
}

export interface CareerEntry {
  period: string
  organization: string
  role: string
  scope: string
  highlights: string[]
}

export const profileMeta = {
  monogram: 'Yoeiritsu',
  rolePrimary: 'AI 平台架构师',
  roleSecondary: 'IT & AI 架构负责人',
  tagline:
    '兼顾开源 Agent 插件内核生态共建与企业级双架构生产落地——将确定的 IT 底座（GPU 算力、统一身份、AI 网关、等保合规）与概率性的智能体编排收敛在同一套工程纪律之下。',
  email: 'yoeiritsu@gmail.com',
  github: 'https://github.com/eiritsu',
  githubHandle: 'github.com/eiritsu',
  stats: [
    { code: 'GATEWAY LATENCY', value: '< 20 ms', label: '自研 Go AI 网关单节点转发' },
    { code: 'LOCAL COMPUTE', value: '8 × 5090', label: '192 GB 显存异构算力池' },
    { code: 'OPEN SOURCE', value: '8 Bundles', label: 'DSH 生态插件独立发布' },
    { code: 'E2E VERIFIED', value: '411 / 411', label: '七大运营板块自动化全通' },
  ],
}

export const architecturalPillars = [
  {
    numeral: 'I',
    code: 'DUAL PARADIGM',
    title: 'AI 驱动业务 × 业务驱动 AI',
    desc: '按业务确定性边界并行设计两套平台：开放式长任务由多 Agent DAG 自主规划执行；强事务单据则由 BPMN + PostgreSQL 事务主导，AI 作为受控子流程嵌入。',
  },
  {
    numeral: 'II',
    code: 'GOVERNANCE & SANDBOX',
    title: '企业级 AI 网关与安全沙箱',
    desc: '自研 Go 网关统一纳管 112 个模型与四级实时配额，OIDC + OpenLDAP 打通 15+ 业务系统；容器化只读沙箱与 MCP OAuth 2.1 确保多租户凭据与执行隔离。',
  },
  {
    numeral: 'III',
    code: 'OPEN ECOSYSTEM',
    title: 'Computer-Use 与插件微内核',
    desc: '独立打造跨平台语音与屏幕 Computer-Use Agent（MyDive），并在 GitHub 持续维护 DeepSeek Harness 8 款插件包、Pi-Harness 内核及 Karpathy LLM Wiki 会话知识插件。',
  },
  {
    numeral: 'IV',
    code: 'INFRA & COMPLIANCE',
    title: '算力基建与企业安全合规',
    desc: '8 年企业基础设施纵深：从单机 8 卡 GPU 算力池、vLLM 推理、跨境双节点组网（月省 3–7 万），到等保 2.0 三级认证与大模型/算法合规备案。',
  },
]

export const openSourceProjects: OpenSourceProject[] = [
  {
    id: 'mydive',
    index: 'OSS — 01',
    name: 'MyDive',
    subtitle: '跨平台语音与屏幕 Computer-Use Agent（参考 SkyDive 理念复刻 · macOS & Windows）',
    language: 'Python / Electron',
    updatedAt: '2026.12',
    badgeLabel: 'MIT · Desktop + MCP + Protocol v1',
    thesis:
      '参考 ChatGPT SkyDive 理念从 0 构建的模型无关桌面级语音与视觉操控智能体。采用 Electron 35 悬浮交互端 + Python 3.12 本地 Brain & Desktop Bridge + JSON Schema WebSocket 协议，兼顾实时全双工操控、零模型成本本机快路径与严格安全护栏。',
    architecturePoints: [
      '双引擎实时与多模型路由：支持「主规划模型 + OpenAI Realtime / Gemini Live / Qwen」全双工并发协作与 MCP（Streamable HTTP + Bearer 鉴权）直接委托，内置 20+ 供应商及本地 Ollama / vLLM / LM Studio 适配器',
      '本机快路径与跨端原生感知：遵循「控件树优先（macOS AX / Windows UIA，零模型开销）→ 本机 OCR（Apple Vision / WinRT）→ 视觉模型兜底」分级定位链路，支持确定性 local_plan 语法与断点终止',
      '四模式与硬核安全护栏：提供 dry-run / guide（只读画布禁发键鼠）/ background / drive 四模式；内置不可逆操作分级门禁、隐私窗口像素遮罩（lit_outside）及双击 Esc 急停开关，并实现独立 CPython 3.12 跨端打包分发',
    ],
    deliverables: [
      'macOS DMG + Windows x64 NSIS 免环境安装包',
      '10 套单元测试回归（协议契约 / OCR / UIA / 实时桥接）',
    ],
    tags: ['Python 3.12', 'Electron 35', 'Computer-Use', 'Realtime API', 'MCP', 'Apple Vision / UIA'],
  },
  {
    id: 'dsh-ecosystem',
    index: 'OSS — 02',
    name: 'DeepSeek-Harness-plugins & Desktop',
    subtitle: 'Cordis 微内核插件生态与企业桌面客户端发行版',
    language: 'TypeScript',
    updatedAt: '2026.11',
    repoUrl: 'https://github.com/eiritsu/DeepSeek-Harness-plugins',
    secondaryRepoUrl: 'https://github.com/eiritsu/DeepSeek-Harness-Desktop',
    secondaryRepoLabel: 'Desktop Repo',
    thesis:
      '围绕 DeepSeek Harness「Everything-is-a-Plugin」Cordis 架构，独立维护桌面客户端与 8 款可热插拔 Release 插件包（v0.2.2-rc.1），覆盖多平台 IM 网关、双源技能市场、macOS Computer Use 与红队演练沙箱。',
    architecturePoints: [
      '插件生态分发：发布 Superagent、7 端 IM 集成（飞书/钉钉/企微/微信/QQ/Telegram/Discord）、GitHub + skills.sh 双源技能目录（支持 SKILL.md 预览与 Commit 锁定安装）等 8 个兼容包',
      '安全与沙箱扩展：维护 macOS Computer Use 自包含助手（dsh-cua-bundle）及提示词注入与 Docker Kali 红队评测套件（dsh-purge），剔除 CSS 构建路径泄漏风险',
      '桌面端内核修复：在 DeepSeek-Harness-Desktop 改进 PTC 语法诊断、模板字面量提示与 REPL 内置变量遮蔽问题，对齐 0.2.2-rc.1 版本打包发布',
    ],
    deliverables: [
      '8 个独立 Release 插件包（v0.2.2-rc.1.20261110.1）',
      '兼容 Web 与 Electron Desktop 双端运行',
    ],
    tags: ['TypeScript', 'Cordis', 'Electron', 'IM Gateway', 'Computer Use', 'Red Team'],
  },
  {
    id: 'pi-harness',
    index: 'OSS — 03',
    name: 'Pi-Harness',
    subtitle: '自研分层式 AI 编码 Agent 宿主内核与桌面客户端',
    language: 'TypeScript',
    updatedAt: '2026.09',
    repoUrl: 'https://github.com/eiritsu/Pi-Harness',
    thesis:
      '独立设计的模块化 Agent Harness 工程（core / kernel / protocol / ui 四层解耦），通过插件注册表驱动一切可扩展点，实现多预设热切换与跨重启状态持久化。',
    architecturePoints: [
      '四层架构解耦：拆分为 core、kernel、protocol、ui 独立工作区，统一协议边界与 Host 平面控制流',
      '注册表与热切换：实现 ⌘K 全局命令面板与扩展点注册表，支持模型配置、预设与工作区状态在应用重启后无损持久化恢复',
      '桌面端工程交付：完成 macOS DMG 打包管线、应用内自动检查更新与 GitHub Actions CI Release 自动化流水线',
    ],
    deliverables: [
      '完整 Monorepo 四层内核源码',
      '自动化 DMG 打包与 Release CI 流水线',
    ],
    tags: ['TypeScript', 'Agent Kernel', 'Plugin Registry', 'Desktop UI', 'CI/CD'],
  },
  {
    id: 'hermes-wiki',
    index: 'OSS — 04',
    name: 'hermes-wiki-plugin',
    subtitle: 'Karpathy LLM Wiki 范式 — 会话自动沉淀知识库插件',
    language: 'Python / JS',
    updatedAt: '2026.07',
    stars: 2,
    repoUrl: 'https://github.com/eiritsu/hermes-wiki-plugin',
    thesis:
      '解决 Agent 会话结束即知识沉没的痛点。在每轮对话结束后自动完成质量评分、主题分类与实体抽取，将零散对话蒸馏为可跨会话聚合演进的结构化 Wiki 页面。',
    architecturePoints: [
      '双模式存储架构：同时提供 Hermes Extension 集成模式与 Standalone 独立 SQLite 运行模式，适配不同宿主环境与桌面侧边栏展示',
      '智能蒸馏管线：内置 1–5 分会话质量过滤、主题归一与冲突协调、关键决策/踩坑事实抽取，并将跨会话同主题自动聚合成演进时间线',
      '多语言国际化：完整支持中、英、日、韩、德、法、西 7 种语言自动按对话语种生成 Wiki 页面',
    ],
    deliverables: [
      'Extension + Standalone 双架构插件',
      '7 国语言文档与自动主题聚合引擎',
    ],
    tags: ['Python', 'JavaScript', 'SQLite', 'LLM Wiki', '7-Lang i18n'],
  },
  {
    id: 'browser-remote',
    index: 'OSS — 05',
    name: 'browser-remote-control',
    subtitle: '面向 AI Agent 的真实浏览器远程控制扩展与桥接服务',
    language: 'JavaScript',
    updatedAt: '2026.07',
    repoUrl: 'https://github.com/eiritsu/browser-remote-control',
    thesis:
      '弥补无头浏览器丢失登录态的短板，通过 Chrome MV3 / Firefox MV2 扩展 + HTTP 轮询桥接 + CLI，让 AI Agent 安全复用用户真实浏览器会话、Cookie 与页面上下文。',
    architecturePoints: [
      '双引擎扩展与 CSP 穿透：同时兼容 Chrome (MV3) 与 Firefox (MV2)，通过 chrome.scripting.executeScript (world: MAIN) 安全绕过页面 CSP 限制',
      '4 路网页工具路由范式：在文档与 CLI 中确立 web_search / web_extract / headless / real-browser 四象限工具路由标准，避免 Agent 盲目启动重型浏览器',
    ],
    deliverables: [
      'Chrome MV3 + Firefox MV2 双端扩展',
      'HTTP Bridge Server 与单行 CLI 控制工具',
    ],
    tags: ['Chrome MV3', 'Firefox MV2', 'HTTP Bridge', 'AI Tooling', 'CLI'],
  },
  {
    id: 'meeting-minutes',
    index: 'OSS — 06',
    name: 'meeting-minutes-interview',
    subtitle: '音视频面试与会议结构化纪要全链路流水线',
    language: 'Python',
    updatedAt: '2026.07',
    repoUrl: 'https://github.com/eiritsu/meeting-minutes-interview',
    thesis:
      '集成音视频自动抽轨、EBU R128 响度归一化、VAD 静音切分、说话人分离与大模型多模板精炼，输出结构化双语会议/面试纪要并存入 SQLite 历史库。',
    architecturePoints: [
      '音频工程预处理：基于 EBU R128 (-16 LUFS) 统一响度，按自然语音停顿执行 VAD 切片与限流保护，保障长音频串行转写稳定性',
      '多语种 ASR 与模板化精炼：集成 SenseVoiceSmall 免费 ASR 与说话人分离，内置面试/周会/产品评审模板及 SQLite 历史检索统计',
    ],
    deliverables: [
      '音频预处理 + ASR + LLM 端到端 CLI 管线',
      'SQLite 本地历史检索与统计模块',
    ],
    tags: ['Python', 'ASR', 'VAD', 'Speaker Diarization', 'SQLite'],
  },
  {
    id: 'image-dev',
    index: 'OSS — 07',
    name: 'image-dev',
    subtitle: 'Dify 第三方 OpenAI 兼容文生图 / 图生图插件',
    language: 'Python',
    updatedAt: '2025.11',
    repoUrl: 'https://github.com/eiritsu/image-dev',
    thesis:
      '面向 Dify 工作流平台的图像生成与编辑扩展插件，统一封装 OpenAI 兼容生图协议，支持自定义 API Base URL、Bearer 鉴权与分辨率/步数/CFG/Seed 全参数配置。',
    architecturePoints: [
      '支持 text-to-image 与 image-to-image 双模式，兼容主流第三方中转网关与自建生图推理服务',
      '完整封装 Dify 插件打包规范与参数 Schema，支持一键 zip 导入即用',
    ],
    deliverables: [
      'Dify 标准化插件包与参数表单配置',
    ],
    tags: ['Python', 'Dify Plugin', 'Text-to-Image', 'Image-to-Image'],
  },
]

export const enterpriseProjects: EnterpriseProject[] = [
  {
    id: 'dual-ai-platform',
    index: 'ENT — 01',
    domain: '平台与双架构',
    title: '企业 AI 工作平台（AI 驱动业务 / 业务驱动 AI 双架构并行）',
    period: '2026.08 – 至今',
    role: '总架构师',
    outcome: '按业务确定性边界并行落地两套工作平台架构，内置 50+ 技能、容器沙箱、飞书 MCP 服务及在途单据版本隔离机制。',
    context: '开放式运营巡检需要 AI 自主规划执行，而采购、库存、财务过账等核心经营单据要求确定性流转与严格事务一致性，单一范式无法兼顾。',
    architecturePoints: [
      'AI 驱动业务（多 Agent 协同）：面向非结构化长任务，总控将目标拆解为 DAG 并分派至无外网 Docker 容器沙箱并行执行（LangGraph），支持状态持久化、局部重试、数字员工排班交工与双闭环评测审批发布',
      '企业级 MCP 沙箱：设计并落地多用户隔离的 Feishu MCP Server（Streamable HTTP + MCP OAuth 2.1），按 SSO 用户隔离独立 Workspace 与 API Key，容器以非 root 只读根文件系统运行',
      '业务驱动 AI（双层 ERP/OA 架构）：面向强事务单据，参考 Odoo 20 拆分「确定性 BPMN 主流程（SpiffWorkflow + PostgreSQL 事务）」与「受控 AI 子流程（LangGraph）」，以 Cordis 插件微内核实现业务域热插拔、在途单据版本冻结与授权撤回隔离',
    ],
    tags: ['LangGraph', 'BPMN / SpiffWorkflow', 'Cordis', 'MCP OAuth 2.1', 'Docker Sandbox', 'Milvus'],
  },
  {
    id: 'ai-gateway-sso',
    index: 'ENT — 02',
    domain: '网关与算力',
    title: '企业 AI 网关与统一身份认证平台',
    period: '2026.07 – 至今',
    role: '架构设计与核心开发',
    outcome: '单节点网关转发延迟低于 20 ms，统一纳管 112 个上游模型规格，支撑 15+ 套内部业务系统单点登录与调用账本审计。',
    context: '企业内部各业务系统账号孤岛严重，研发与业务应用分散直连商业大模型导致接口标准不一、API Key 暴露及部门调用费用无法核算。',
    architecturePoints: [
      '统一身份与通知中心：基于 Java Spring Boot 实现 OIDC / OAuth 2.0 + PKCE 授权服务、飞书长连接通讯录事件同步与死信重放，兼容 OpenLDAP 打通存量系统；独立通知中心基于 Transactional Outbox 保障幂等投递',
      '自研 Go AI 网关：支持上游渠道模型自动探测与定时上下线、SSE / WebSocket 流式代理、渠道故障切换，以及「个人 > 所在部门 > 上级部门 > 全司」四级实时配额继承',
      '独立用量账本与可观测：高频调用异步进入独立用量账本并支持 BI 报表导出，全链路接入 Prometheus + Loki 实现审计追溯与异常告警',
    ],
    tags: ['Go', 'Java Spring Boot', 'OIDC / OAuth 2.0', 'OpenLDAP', 'Transactional Outbox', 'Prometheus + Loki'],
  },
  {
    id: 'patent-agent',
    index: 'ENT — 03',
    domain: '平台与双架构',
    title: '多模态专利撰写与审查 Agent 平台',
    period: '2026.06 – 至今',
    role: '平台架构师（主导设计）',
    outcome: '在阿里云交付端到端专利工作台，将异构技术交底材料转化为可编辑权利要求书、说明书与合规黑白附图，支持人工审查修订后导出标准 Word 审阅稿。',
    context: '专利交底材料涵盖扫描件、复杂图纸与公式，说明书各章需与权利要求强一致，生成中断易造成返工，且资深代理人的修订经验难以在团队内沉淀复用。',
    architecturePoints: [
      '权利要求驱动与断点续写：先生成权利要求书作为后续章节上下文，后台逐章异步落库并支持失败断点续写与多版本快照回滚；三栏工作台提供段落、子句、字符三级差异对照修订',
      '规则自进化经验池：从人工确认的修订差异中自动提炼通用撰写规则，沉淀至团队经验池（Team Pool）按需启用复用',
      '合规生图与思考强度分级：视觉模型解析图片交底书，依据技术方案与《审查指南》输出图规格并渲染黑白专利附图；按撰写、视觉、查重任务分级调控模型思考强度（Reasoning Effort）',
    ],
    tags: ['Python FastAPI', 'PostgreSQL', 'React', 'Multimodal VLM', 'Diff & Rule Evolution', '阿里云'],
  },
  {
    id: 'gpu-network-infra',
    index: 'ENT — 04',
    domain: '网关与算力',
    title: '本地 GPU 异构算力底座与跨境网络重构',
    period: '2026.07 – 至今',
    role: '架构与交付负责人',
    outcome: '投产单机 8× RTX 5090 异构算力池（24 GB/卡，共 192 GB）并部署 vLLM；自建跨境网络替代高价 SD-WAN 专线，每月节省 3–7 万元。',
    context: '研发侧同时存在模型推理微调、光学引擎计算与 Unity3D 渲染多类高密度 GPU 负载；同时原有跨境访问高度依赖昂贵专线且缺乏内网统一监控。',
    architecturePoints: [
      '本地 GPU 算力池：主导整机选型上架、CUDA 环境搭建与基于容器的 GPU 资源隔离，部署 vLLM 推理服务对接内部 AI 网关并持续监控显存与吞吐，共池支撑 AI 与图形数值计算',
      '跨境网络重构与 NOC：完成固定 IP 专线割接与华为 USG/S5735 端口隔离，搭建互为备份的新加坡双节点配合 WireGuard + SmartDNS 分流替代 SD-WAN，并自研 NOC 实时监控设备与流量',
    ],
    tags: ['8×RTX 5090', 'CUDA', 'vLLM', 'GPU 容器隔离', 'WireGuard', 'SmartDNS', 'NOC'],
  },
  {
    id: 'business-ai-scenarios',
    index: 'ENT — 05',
    domain: '业务与基建',
    title: '企业 AI 业务场景落地（HR 招聘 / 采购比价 / 运营审批 / 制造工具）',
    period: '2025.08 – 至今',
    role: '架构与核心交付',
    outcome: 'HR 简历初筛由 15 分钟缩短至 10 秒内；七大运营板块通过 Playwright 自动化验收 411/411 项全通；多模型动态路由降低调用成本 30%。',
    context: '招聘初筛、供应商询比价、跨部门运营审批与产线光学测试分散在多套孤立软件中，人工操作繁重且缺乏统一认证与安全权限边界。',
    architecturePoints: [
      'HR 招聘闭环：基于 Rust (Tauri v2) + React 构建桌面与 Web 双端应用，集成 OCR + LLM 简历打分、注水风险识别及飞书日程/会议室/双面试官独立评价闭环',
      '采购比价与审批引擎：实现 Excel BOM 与多份 PDF 图纸自动匹配、定点前匿名报价及只读沙箱 Agent 辅助比价；自研多租户审批引擎静态拦截死循环与断链，支持 5 分钟–24 小时定时去重预警',
      '制造业光学工具：构建 Linux Docker Web 工作台，经 Windows Bridge 安全桥接产线 .NET/OpenCvSharp 光学测试与畸变矫正程序，严格隔离重任务执行边界',
    ],
    tags: ['Rust Tauri v2', 'Playwright', 'OCR / LLM', 'Workflow Engine', 'Windows Bridge'],
  },
  {
    id: 'compliance-it-governance',
    index: 'ENT — 06',
    domain: '业务与基建',
    title: '安全合规、虚拟化集群与 IT 资产智能治理',
    period: '2019.07 – 2026.06',
    role: 'IT 管理与体系负责人',
    outcome: '通过等保 2.0 三级认证并规划 ICP / 大模型登记 / 算法备案；核心集群可用性达 99.99%（利用率 30% → 70%）；全球会议网络优化年省 17 万；审计报告由 4 天缩至 30 分钟。',
    context: '多地分支机构、跨境协同与核心业务系统扩容背景下，需同时满足监管安全合规、算力资源利用率提升与千台级 IT 资产精细化治理。',
    architecturePoints: [
      '虚拟化与合规体系：搭建 VMware 超融合、桌面云与 80+ 节点集群（终端故障率降 60%）；主导等保三级体系建设、公安网安审查零事故与零硬件预算搬迁 0 停机重构',
      '资产 AI 化与团队体系：以 Snipe-IT + RFID 纳管 1800+ 设备并接入大模型实现自动发现、审计报告自动生成与故障预测；金蝶 K3 Wise 二开提效 6 倍；带领 5 人团队及外包沉淀 25+ 份 SOP',
    ],
    tags: ['等保 2.0 三级', '大模型备案', 'VMware 超融合', 'Snipe-IT + RFID', '金蝶 K3 二开'],
  },
]

export const careerTimeline: CareerEntry[] = [
  {
    period: '2026.07 – 至今',
    organization: '智能制造与工业 AI 科技企业',
    role: 'AI 架构师',
    scope: '主导企业 AI 网关、双架构工作流平台、专利平台与 GPU 算力基建',
    highlights: [
      '从 0 建成 Go AI 网关（<20 ms，纳管 112 模型）与 Spring Boot 统一身份中心，接入 15+ 内部系统',
      '落地「AI 驱动业务 / 业务驱动 AI」双架构平台、阿里云专利工作台及 8×5090 本地算力池',
      '重构跨境网络替代 SD-WAN（月省 3–7 万），推进 ICP / 大模型登记 / 算法备案与等保建设',
    ],
  },
  {
    period: '2025.08 – 2026.06',
    organization: '三地知识产权咨询企业',
    role: 'IT Director',
    scope: '统筹京沪津三地 IT 业务与 AI 工具开发',
    highlights: [
      '1 个月内打通 CRM / ERP / OA 跨部门数据，落地邮件分级（95% 准确）与合同风险审阅（省时 70%+）',
      '建立本地结构化分层检索知识库替代常规向量 RAG，检索命中率从 ~60% 提至 95%+（<200 ms）',
      '配合完成公安网络安全审查全年零事故，三地资产实现 Snipe-IT + RFID 全生命周期治理',
    ],
  },
  {
    period: '2024.12 – 2025.05',
    organization: '个人创业',
    role: 'AI FDE（驻场交付）',
    scope: '为新能源等企业客户驻场落地 AI workflow 项目',
    highlights: [
      '完成从客户现场需求调研、架构设计到生产环境上线的完整闭环交付',
    ],
  },
  {
    period: '2022.07 – 2024.09',
    organization: '互联网医疗科技企业（250 人）',
    role: 'IT 经理',
    scope: '带领 3 人团队，负责虚拟化底座、等保合规与内部 AI 工具起步',
    highlights: [
      '搭建 VMware 超融合集群（核心可用性 99.99%，资源利用率 30% → 70%），通过等保 2.0 三级认证',
      '优化全球网络与跨国会议质量（流畅度 98%+，年省 17 万）；部署内部咨询机器人自动处理 60% 问题',
    ],
  },
  {
    period: '2018.07 – 2022.06',
    organization: '大型文化传播集团（1000+ 人）',
    role: 'IT 主管',
    scope: '带领 5 人及驻场外包团队，负责集群、信息安全与 ERP 二开',
    highlights: [
      '运维 80+ 节点集群（故障率降 80%），独立完成金蝶 K3 Wise 二开（流程/报表/接口，效率提升 6 倍）',
      '纳管 1400+ 台资产数字化台账，建立考核制度与 25+ 份标准化运维 SOP',
    ],
  },
]

export const skillColumns = [
  {
    index: '01',
    title: 'AI 平台与双架构编排',
    items: [
      'LangGraph 状态机编排 / BPMN（SpiffWorkflow）+ AI 双层架构',
      'DeepSeek Harness / Cordis 插件微内核 / Pi-Harness 内核设计',
      'MCP（OAuth 2.1 / Streamable HTTP）与非 root 只读容器沙箱',
      '多 Agent 协作、Computer-Use（AX / UIA / Apple Vision OCR）、规则自进化机制',
    ],
  },
  {
    index: '02',
    title: '模型网关与推理 Infra',
    items: [
      'Go AI API Gateway（模型探测、流式代理、四级配额与用量账本）',
      'OIDC / OAuth 2.0 + PKCE 统一身份、OpenLDAP 与飞书组织同步',
      '单机 8× RTX 5090（192 GB）CUDA、GPU 容器隔离与 vLLM 部署调优',
      'Prometheus + Loki 可观测监控、Transactional Outbox 可靠投递',
    ],
  },
  {
    index: '03',
    title: '全栈工程与数据存储',
    items: [
      '主力语言：Go、Python（FastAPI）、TypeScript、Java（Spring Boot）',
      '跨端交付：Rust（Tauri v2）、React / Vue 3、Electron、Playwright E2E',
      '数据底座：PostgreSQL（pgvector）、Milvus、SQLite（WAL）、Redis、RabbitMQ',
      '企业集成：用友 BIP、金蝶 K3、泛微/致远 OA、CRM 及飞书开放平台',
    ],
  },
  {
    index: '04',
    title: '基建底座与安全合规',
    items: [
      '安全合规：等保 2.0 三级认证、ICP / 大模型登记 / 算法备案规划',
      '网络与虚拟化：华为 USG/S5735、WireGuard + SmartDNS、VMware 超融合',
      '云平台与资产：阿里云 / AWS / 微软云、Snipe-IT + RFID + LLM 自动审计',
      '工程治理：5 人+外包团队管理、OKR / SOP（25+ 份）体系沉淀',
    ],
  },
]
