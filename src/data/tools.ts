import type { Stage, StageId, Tool } from '../types/tool';

/** 星标数核验时间（GitHub REST API） */
export const STARS_VERIFIED_AT = '2026-12-20';

export const STAGES: Stage[] = [
  {
    id: 'design',
    index: 1,
    name: '审美与设计规范 Skill',
    shortName: '审美规范',
    english: 'Design Taste & Rules',
    description: '动手前先给 AI 装上审美：定风格、配色、字体与质量规则。',
    colorName: 'forest',
    hex: '#1B4332',
    text: 'text-ink',
    bg: 'bg-recessed',
    border: 'border-line',
    dot: 'bg-forest',
    gradient: 'from-forest to-forest',
    ring: 'ring-forest',
  },
  {
    id: 'foundation',
    index: 2,
    name: '原型、样式与基础组件',
    shortName: '原型组件',
    english: 'Prototype & Foundation',
    description: '原型、样式与底层组件，搭出稳定、可定制的界面骨架。',
    colorName: 'bronze',
    hex: '#C5A46D',
    text: 'text-ink',
    bg: 'bg-recessed',
    border: 'border-line',
    dot: 'bg-bronze',
    gradient: 'from-bronze to-bronze',
    ring: 'ring-bronze',
  },
  {
    id: 'motion',
    index: 3,
    name: '微交互、动效与高频控件',
    shortName: '微交互',
    english: 'Motion & Interactions',
    description: '动效、轻提示、拖拽与图表，把「能用」打磨成「好用」。',
    colorName: 'sage',
    hex: '#2D6A4F',
    text: 'text-ink',
    bg: 'bg-recessed',
    border: 'border-line',
    dot: 'bg-forest',
    gradient: 'from-forest to-forest',
    ring: 'ring-forest',
  },
  {
    id: 'verify',
    index: 4,
    name: '预览与浏览器验收',
    shortName: '浏览器验收',
    english: 'Preview & Verification',
    description: '组件单独预览，再让 Agent 打开真实浏览器截图验收。',
    colorName: 'forest',
    hex: '#1B4332',
    text: 'text-ink',
    bg: 'bg-recessed',
    border: 'border-line',
    dot: 'bg-bronze',
    gradient: 'from-bronze to-bronze',
    ring: 'ring-bronze',
  },
];

export const STAGE_MAP: Record<StageId, Stage> = STAGES.reduce(
  (acc, stage) => {
    acc[stage.id] = stage;
    return acc;
  },
  {} as Record<StageId, Stage>,
);

export const TOOLS: Tool[] = [
  // ───────────────────────── 1. 审美与设计规范 Skill ─────────────────────────
  {
    id: 'ui-ux-pro-max',
    name: 'UI UX Pro Max',
    enName: 'UI UX Pro Max',
    stage: 'design',
    stars: 165857,
    license: 'MIT',
    github: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
    website: 'https://www.uupm.cc/',
    icon: 'palette',
    kind: 'skill',
    tagline: '按行业和产品风格生成整套配色、字体和界面规范',
    summary:
      '给 AI 的「设计大脑」：内置大量行业风格、配色与字体搭配方案，只要说明产品类型与品牌调性，就能一次性产出可直接落地的整套界面规范。',
    highlights: [
      '覆盖 60+ 行业风格库，支持生成配色、字体、间距、圆角整套 Design Token',
      '输出结构化的规范文档，后续页面都按同一套视觉语言执行',
      '一条命令接入 Claude Code、Cursor、Codex、Copilot 等 20+ AI 工具',
    ],
    useCases: ['配色系统', '字体搭配', '品牌规范', '行业风格'],
    install: [
      'npm install -g ui-ux-pro-max-cli',
      'uipro init --ai claude   # 或 cursor / codex / copilot',
    ],
    snippet: `uipro init --ai claude
# 对话里直接说：用 ui-ux-pro-max 为「精品咖啡品牌」生成整套界面规范`,
    packages: [],
    commands: ['npm install -g ui-ux-pro-max-cli', 'uipro init --ai claude'],
    promptNote:
      '先用 UI UX Pro Max 按行业与产品调性生成整套配色、字体、间距与圆角规范，再开始写任何界面代码。',
  },
  {
    id: 'taste-skill',
    name: 'Taste Skill',
    enName: 'Taste Skill',
    stage: 'design',
    stars: 131482,
    license: 'MIT',
    github: 'https://github.com/Leonxlnx/taste-skill',
    website: 'https://tasteskill.dev',
    icon: 'shapes',
    kind: 'skill',
    tagline: '约束 Agent 按商业产品水准排页面、选字体和配图，避免模板感',
    summary:
      '专治「一眼 AI」的模板脸：让 Coding Agent 先做艺术方向、找参考图、按商业产品水准排版选字体，最后再用浏览器自检成品。',
    highlights: [
      '强制 Agent 先确定艺术方向与参考图，再动手排版和选配图',
      '按真实商业产品的版式、字体层级与留白标准执行',
      '内置浏览器检查环节，生成后自己看一眼再交付',
    ],
    useCases: ['艺术指导', '参考图', '版式规划', '去模板感'],
    install: ['npx skills add Leonxlnx/taste-skill --skill design-taste-frontend'],
    snippet: `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
# 对话里说：按 design-taste-frontend 的流程，先给 3 个视觉方向再动手`,
    packages: [],
    commands: ['npx skills add Leonxlnx/taste-skill --skill design-taste-frontend'],
    promptNote:
      '遵循 Taste Skill 流程：先确定艺术方向与参考图，再排版、选字体和配图，禁止套用千篇一律的模板布局。',
  },
  {
    id: 'impeccable',
    name: 'Impeccable',
    enName: 'Impeccable',
    stage: 'design',
    stars: 128692,
    license: 'Apache-2.0',
    github: 'https://github.com/pbakaus/impeccable',
    website: 'https://impeccable.style',
    icon: 'badge-check',
    kind: 'skill',
    tagline: '内置 62 条界面质量检查规则，让 Agent 对已有页面做审美评审和精修',
    summary:
      '把设计评审变成可执行的规则：内置 62 条界面质量检查项，让 Agent 针对已有页面做 critique、audit、polish，拦截 AI 味与常见 UI 瑕疵。',
    highlights: [
      '62 条可执行检查规则，覆盖对比度、层级、间距、对齐与动效',
      '支持扫描本地源码或线上页面，输出可执行的修改报告',
      'critique / audit / polish 等指令直接调用，精修流程标准化',
    ],
    useCases: ['界面评审', '精修打磨', 'AI 味拦截', '可访问性'],
    install: ['npx impeccable install', 'npx impeccable detect src/'],
    snippet: `npx impeccable install
npx impeccable detect src/                       # 扫描本地源码
npx impeccable detect https://your-site.com      # 评审线上页面`,
    packages: [],
    commands: ['npx impeccable install'],
    promptNote:
      '交付前运行 Impeccable（npx impeccable detect src/），按 62 条界面质量规则做审美评审与精修，修复所有高优先级问题。',
  },
  {
    id: 'emil-skills',
    name: 'Emil Kowalski Skills',
    enName: 'Emil Kowalski Skills',
    stage: 'design',
    stars: 66907,
    license: 'MIT',
    github: 'https://github.com/emilkowalski/skills',
    website: 'https://aiforui.dev/skills',
    icon: 'sparkles',
    kind: 'skill',
    tagline: 'Vercel/Linear 设计工程经验沉淀的界面与动效 Skill，选对微交互曲线和时长',
    summary:
      '把 Vercel、Linear 级别的设计工程经验写成 Skills：教 Agent 为不同交互选对缓动曲线、时长与弹簧参数，让界面「手感」在线。',
    highlights: [
      '一线设计工程师实战经验沉淀，专注按钮反馈、弹层过渡等微交互手感',
      '覆盖缓动曲线、时长、弹簧参数与可访问性细节',
      '一条命令接入全套设计 / 工程 Skills',
    ],
    useCases: ['缓动曲线', '微交互', '手势反馈', '设计工程'],
    install: ['npx skills@latest add emilkowalski/skills'],
    snippet: `npx skills@latest add emilkowalski/skills
# 对话里说：按 Emil 的动效原则，为按钮和弹层选择缓动曲线与时长`,
    packages: [],
    commands: ['npx skills@latest add emilkowalski/skills'],
    promptNote:
      '微交互遵循 Emil Kowalski Skills：按交互类型选择正确的缓动曲线、时长与弹簧参数，避免夸张或毫无反馈。',
  },

  // ───────────────────────── 2. 原型、样式与基础组件 ─────────────────────────
  {
    id: 'penpot',
    name: 'Penpot',
    enName: 'Penpot',
    stage: 'foundation',
    stars: 63646,
    license: 'MPL-2.0',
    github: 'https://github.com/penpot/penpot',
    website: 'https://penpot.app',
    icon: 'pen-tool',
    kind: 'platform',
    tagline: '开源免费原型设计工具，直接导出前端代码和设计变量',
    summary:
      '开源免费的原型设计平台，原生支持 Design Token 与代码导出，可自托管、可实时协作，让设计与前端共享同一套设计变量。',
    highlights: [
      '完全开源、支持自托管，设计资产与数据掌握在自己手里',
      '原生支持 Design Token / CSS 变量，设计与代码使用同一套值',
      '浏览器即可协作，并能通过 MCP 让 AI 读取设计稿与变量',
    ],
    useCases: ['原型设计', '设计变量', '代码导出', '团队协作'],
    install: ['git clone https://github.com/penpot/penpot.git', '# 或按官方文档用 Docker 自托管：https://penpot.app/self-host'],
    snippet: `# 浏览器打开 https://penpot.app 即可免费使用
# 自托管：参照 https://penpot.app/self-host 用 Docker 部署
# 设计变量 → 导出 CSS / JSON → 交给前端与 AI 直接使用`,
    packages: [],
    commands: ['# Penpot：浏览器打开 https://penpot.app，或按官方文档 Docker 自托管'],
    promptNote:
      '如已有 Penpot 设计稿或 Design Token，请直接读取其中的变量与布局，不要凭空编造样式。',
  },
  {
    id: 'shadcn-ui',
    name: 'shadcn/ui',
    enName: 'shadcn/ui',
    stage: 'foundation',
    stars: 131081,
    license: 'MIT',
    github: 'https://github.com/shadcn-ui/ui',
    website: 'https://ui.shadcn.com',
    icon: 'component',
    kind: 'lib',
    tagline: '组件源码拷进项目里改，AI 写前端命中率最高',
    summary:
      '不是传统组件库，而是把可定制的组件源码直接复制进项目：基于 Radix UI 与 Tailwind CSS，视觉和逻辑都归你，是 AI 写前端命中率最高的组件底座。',
    highlights: [
      '源码直接放进项目，想怎么改就怎么改，没有黑盒样式依赖',
      '基于 Radix 无障碍原语，键盘与焦点行为开箱即用',
      '注册表生态丰富，可与 Magic UI 等组件无缝混用',
    ],
    useCases: ['组件底座', '表单', '对话框', '数据展示'],
    install: ['npx shadcn@latest init', 'npx shadcn@latest add button card dialog input'],
    snippet: `npx shadcn@latest init
npx shadcn@latest add button card dialog input sonner`,
    packages: [],
    commands: ['npx shadcn@latest init', 'npx shadcn@latest add button card dialog'],
    promptNote:
      '所有业务组件优先用 shadcn/ui 生成源码再定制，不要手写重复的基础组件。',
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    enName: 'Tailwind CSS',
    stage: 'foundation',
    stars: 99217,
    license: 'MIT',
    github: 'https://github.com/tailwindlabs/tailwindcss',
    website: 'https://tailwindcss.com',
    icon: 'wind',
    kind: 'lib',
    tagline: '类名控布局、间距和响应式',
    summary:
      '工具优先的 CSS 框架：用类名直接控制布局、间距、颜色与响应式，是 AI 生成样式最通用、最不容易出错的表达方式。',
    highlights: [
      '工具类即设计系统，改样式不用在多个文件之间来回切换',
      '移动端优先的响应式断点，深色模式一行类名搞定',
      'v4 引擎更快，配置直接写在 CSS 里',
    ],
    useCases: ['布局', '间距', '响应式', '主题色'],
    install: ['npm install tailwindcss @tailwindcss/vite'],
    snippet: `// vite.config.ts
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ plugins: [react(), tailwindcss()] })`,
    packages: ['tailwindcss'],
    commands: [],
    promptNote:
      '样式一律使用 Tailwind CSS 工具类完成，保持移动端响应式与深浅色主题一致。',
  },
  {
    id: 'radix-ui',
    name: 'Radix UI',
    enName: 'Radix Primitives',
    stage: 'foundation',
    stars: 19844,
    license: 'MIT',
    github: 'https://github.com/radix-ui/primitives',
    website: 'https://www.radix-ui.com/primitives',
    icon: 'layers',
    kind: 'lib',
    tagline: '无样式底层交互组件，弹窗/下拉/键盘兜底',
    summary:
      '无样式、可访问的底层交互原语：弹窗、下拉、菜单、标签页等复杂交互的键盘导航、焦点管理与 ARIA 属性全部帮你兜底。',
    highlights: [
      '严格遵循 WAI-ARIA 无障碍标准，键盘与读屏体验稳健',
      '不带任何视觉样式，外观完全由你（和 Tailwind）决定',
      '焦点管理、滚动锁定、外部点击等细节开箱即用',
    ],
    useCases: ['弹窗', '下拉菜单', '标签页', '无障碍交互'],
    install: ['npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu'],
    snippet: `import * as Dialog from '@radix-ui/react-dialog'
<Dialog.Root><Dialog.Trigger>打开</Dialog.Trigger><Dialog.Portal>…</Dialog.Portal></Dialog.Root>`,
    packages: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
    commands: [],
    promptNote:
      '弹窗、下拉菜单、Tooltip 等交互使用 Radix UI 原语，保证键盘与无障碍体验。',
  },
  {
    id: 'lucide',
    name: 'Lucide',
    enName: 'Lucide Icons',
    stage: 'foundation',
    stars: 26624,
    license: 'ISC / MIT',
    github: 'https://github.com/lucide-icons/lucide',
    website: 'https://lucide.dev',
    icon: 'feather',
    kind: 'lib',
    tagline: '线条干净、风格统一的开源图标库',
    summary:
      '社区驱动的开源图标库，提供 2000+ 风格统一的矢量图标与 React 组件，线条干净、尺寸描边可调，适配任何主题。',
    highlights: [
      '2000+ 图标，统一 24px 网格与描边风格，界面观感协调',
      '按需引入组件，打包体积小，支持自定义尺寸与描边粗细',
      '图标命名语义清晰，AI 生成时最不容易引用错',
    ],
    useCases: ['界面图标', '导航', '状态提示', '空状态'],
    install: ['npm install lucide-react'],
    snippet: `import { Sparkles, Search, Star } from 'lucide-react'
<Sparkles className="h-5 w-5" />`,
    packages: ['lucide-react'],
    commands: [],
    promptNote:
      '所有图标统一使用 lucide-react，不要混用多套图标库或手写零散 SVG。',
  },

  // ───────────────────────── 3. 微交互、动效与高频控件 ─────────────────────────
  {
    id: 'motion',
    name: 'Motion',
    enName: 'Motion (Framer Motion)',
    stage: 'motion',
    stars: 37021,
    license: 'MIT',
    github: 'https://github.com/motiondivision/motion',
    website: 'https://motion.dev',
    icon: 'wand-2',
    kind: 'lib',
    tagline: 'Web 主力动画库，弹簧物理/布局过渡/滚动动画',
    summary:
      'Web 端主力动画库：弹簧物理、布局过渡、滚动驱动动画、手势与退出动画一网打尽，React 写法声明式且自然。',
    highlights: [
      '弹簧物理动画自然有生命力，一行 transition 即可调手',
      'layout 属性自动处理列表重排与共享元素过渡',
      '支持手势、滚动驱动与滚动进度，API 对 React 极其友好',
    ],
    useCases: ['弹簧动效', '布局过渡', '页面转场', '滚动动画'],
    install: ['npm install motion'],
    snippet: `import { motion } from 'motion/react'
<motion.div layout whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 320, damping: 22 }} />`,
    packages: ['motion'],
    commands: [],
    promptNote:
      '动效统一用 Motion（motion/react）：弹簧参数保持克制，并支持 prefers-reduced-motion。',
  },
  {
    id: 'magicui',
    name: 'Magic UI',
    enName: 'Magic UI',
    stage: 'motion',
    stars: 24345,
    license: 'MIT',
    github: 'https://github.com/magicuidesign/magicui',
    website: 'https://magicui.design',
    icon: 'sparkles',
    kind: 'lib',
    tagline: '带光效和动效的现成组件，适合官网首屏和展示卡片',
    summary:
      '面向设计工程师的动效组件库：光效、粒子、跑马灯、数字动画等现成组件，通过 shadcn 注册表复制即用，特别适合官网首屏与展示卡片。',
    highlights: [
      '组件源码复制即用，基于 shadcn/ui 注册表，依赖清晰',
      '光效、粒子、渐变文字、边框光束等炫酷效果开箱即用',
      '与 Tailwind CSS、Motion 无缝配合，可自由裁剪',
    ],
    useCases: ['官网首屏', '展示卡片', '光效文字', '落地页'],
    install: ['npx shadcn@latest add @magicui/border-beam'],
    snippet: `npx shadcn@latest add @magicui/border-beam @magicui/animated-shiny-text
import { BorderBeam } from '@/components/magicui/border-beam'`,
    packages: [],
    commands: ['npx shadcn@latest add @magicui/border-beam @magicui/animated-shiny-text'],
    promptNote:
      '官网首屏与展示区块可用 Magic UI 的光效 / 动效组件提升质感，但注意克制，不要堆砌特效。',
  },
  {
    id: 'floating-ui',
    name: 'Floating UI',
    enName: 'Floating UI',
    stage: 'motion',
    stars: 32984,
    license: 'MIT',
    github: 'https://github.com/floating-ui/floating-ui',
    website: 'https://floating-ui.com',
    icon: 'mouse-pointer-2',
    kind: 'lib',
    tagline: '悬浮菜单、气泡提示和下拉框定位，不溢出屏幕边界',
    summary:
      '专业的悬浮元素定位引擎：气泡提示、悬浮菜单、下拉框、局部高亮都能自动翻转、偏移与贴合，永远不会溢出屏幕边界。',
    highlights: [
      '自动翻转、偏移、箭头与边界检测，贴近窗口边缘也优雅',
      '支持虚拟元素、嵌套定位与尺寸自适应',
      '框架无关内核 + React / DOM 绑定，体积小巧性能好',
    ],
    useCases: ['气泡提示', '悬浮菜单', '下拉定位', '局部高亮'],
    install: ['npm install @floating-ui/react'],
    snippet: `import { useFloating, offset, flip, shift } from '@floating-ui/react'
const { refs, floatingStyles } = useFloating({ placement: 'bottom', middleware: [offset(8), flip(), shift()] })`,
    packages: ['@floating-ui/react'],
    commands: [],
    promptNote:
      '气泡提示、悬浮菜单与下拉定位使用 Floating UI，确保贴近屏幕边缘时自动翻转、不溢出。',
  },
  {
    id: 'sonner',
    name: 'Sonner',
    enName: 'Sonner',
    stage: 'motion',
    stars: 13557,
    license: 'MIT',
    github: 'https://github.com/emilkowalski/sonner',
    website: 'https://sonner.emilkowal.ski',
    icon: 'bell-ring',
    kind: 'lib',
    tagline: '手感丝滑的轻提示通知组件',
    summary:
      '手感丝滑的 React 轻提示（Toast）组件：自带细腻的进入 / 退出与堆叠动画，支持 promise 状态自动切换，一行代码就能给操作加上优雅反馈。',
    highlights: [
      '默认就有精致的堆叠、进入与退出动画，几乎零配置',
      'toast.promise 自动处理加载 → 成功 / 失败的切换',
      '可定制主题、位置、操作按钮与关闭按钮',
    ],
    useCases: ['操作反馈', '复制成功', '错误提示', '异步加载'],
    install: ['npm install sonner'],
    snippet: `import { toast, Toaster } from 'sonner'
toast.success('已复制到剪贴板')
<Toaster position="bottom-right" richColors />`,
    packages: ['sonner'],
    commands: [],
    promptNote:
      '所有操作反馈统一使用 Sonner 的 toast，禁止使用浏览器原生 alert。',
  },
  {
    id: 'dnd-kit',
    name: 'dnd kit',
    enName: 'dnd-kit',
    stage: 'motion',
    stars: 17954,
    license: 'MIT',
    github: 'https://github.com/clauderic/dnd-kit',
    website: 'https://dndkit.com',
    icon: 'grip-vertical',
    kind: 'lib',
    tagline: '看板排序和列表拖拽重排最稳的 React 拖拽库',
    summary:
      '现代 React 拖拽工具箱：看板排序、列表重排、网格拖拽都能稳稳实现，模块化架构同时支持鼠标、触摸与键盘无障碍操作。',
    highlights: [
      'Core / Sortable / Utilities 模块化组合，按需引入',
      '传感器抽象完善，指针、触摸与键盘拖拽体验一致',
      '性能优秀，支持虚拟列表与复杂布局的平滑动效',
    ],
    useCases: ['看板拖拽', '列表排序', '无障碍拖拽', '任务管理'],
    install: ['npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities'],
    snippet: `import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'`,
    packages: ['@dnd-kit/core', '@dnd-kit/sortable', '@dnd-kit/utilities'],
    commands: [],
    promptNote:
      '拖拽排序需求使用 dnd-kit（Core + Sortable + Utilities），必须同时支持键盘排序与拖拽手柄。',
  },
  {
    id: 'recharts',
    name: 'Recharts',
    enName: 'Recharts',
    stage: 'motion',
    stars: 27946,
    license: 'MIT',
    github: 'https://github.com/recharts/recharts',
    website: 'https://recharts.github.io',
    icon: 'bar-chart-3',
    kind: 'lib',
    tagline: '后台和数据分析交互图表常用库',
    summary:
      '基于 React 与 D3 的声明式图表库：折线、柱状、饼图、面积图都能用 React 组件直接拼出来，与业务状态天然同步，是后台与数据看板的常青树。',
    highlights: [
      'React 组件式声明图表，和状态、主题联动非常自然',
      '内置折线、柱状、饼图、面积图、雷达图与响应式容器',
      'Tooltip、图例与动画均可完全自定义',
    ],
    useCases: ['数据看板', '柱状图', '趋势图', '后台报表'],
    install: ['npm install recharts'],
    snippet: `import { ResponsiveContainer, BarChart, Bar, Tooltip } from 'recharts'
<ResponsiveContainer width="100%" height={280}><BarChart data={data}><Bar dataKey="value" /><Tooltip /></BarChart></ResponsiveContainer>`,
    packages: ['recharts'],
    commands: [],
    promptNote:
      '数据可视化图表使用 Recharts，配色跟随深浅色主题并保证移动端自适应。',
  },

  // ───────────────────────── 4. 预览与浏览器验收 ─────────────────────────
  {
    id: 'storybook',
    name: 'Storybook',
    enName: 'Storybook',
    stage: 'verify',
    stars: 92006,
    license: 'MIT',
    github: 'https://github.com/storybookjs/storybook',
    website: 'https://storybook.js.org',
    icon: 'book-open',
    kind: 'cli',
    tagline: '组件单独预览各种状态，调样式不用来回切页面',
    summary:
      '业界标准的组件工作台：每个组件的默认、加载、空、错误等状态都能独立预览和调试，同时自动成为团队最好的组件文档。',
    highlights: [
      '组件各种状态独立预览，调样式不用反复切页面造数据',
      '自动生成组件文档，并可与视觉回归 / 交互测试集成',
      '生态成熟，覆盖 React、Vue、Angular 等主流框架',
    ],
    useCases: ['组件预览', '状态调试', '组件文档', '视觉回归'],
    install: ['npx storybook@latest init'],
    snippet: `npx storybook@latest init
npm run storybook`,
    packages: [],
    commands: ['npx storybook@latest init'],
    promptNote:
      '核心组件至少提供一个 Storybook Story，覆盖默认 / 加载 / 空 / 错误等状态。',
  },
  {
    id: 'playwright',
    name: 'Playwright',
    enName: 'Playwright',
    stage: 'verify',
    stars: 102954,
    license: 'Apache-2.0',
    github: 'https://github.com/microsoft/playwright',
    website: 'https://playwright.dev',
    icon: 'monitor-check',
    kind: 'cli',
    tagline: '让 Agent 开真实浏览器跑页面、截图验收排版和交互',
    summary:
      '微软开源的浏览器自动化框架：让 Agent 打开真实浏览器跑页面、截图对比、点击交互，完成过去只能靠人眼做的排版与交互验收。',
    highlights: [
      '真实 Chromium / Firefox / WebKit 浏览器自动化',
      '截图对比与交互脚本，让 AI 自己验收成品与响应式布局',
      '内置 Trace、代码生成、并行测试与失败重试',
    ],
    useCases: ['浏览器验收', '截图对比', '交互测试', '自动化回归'],
    install: ['npm init playwright@latest'],
    snippet: `npx playwright test
npx playwright screenshot --viewport-size=390,844 http://localhost:5173 mobile.png`,
    packages: [],
    commands: ['npm init playwright@latest'],
    promptNote:
      '完成后用 Playwright 打开真实浏览器分别截图验收桌面端与移动端，确认无横向溢出、无控制台报错、深浅色主题均正常。',
  },
];

export const TOOL_MAP: Record<string, Tool> = TOOLS.reduce(
  (acc, tool) => {
    acc[tool.id] = tool;
    return acc;
  },
  {} as Record<string, Tool>,
);

export const TOTAL_STARS = TOOLS.reduce((sum, tool) => sum + tool.stars, 0);

export function getStage(id: StageId): Stage {
  return STAGE_MAP[id];
}

export function getToolsByStage(stage: StageId): Tool[] {
  return TOOLS.filter((tool) => tool.stage === stage);
}
