# DESIGN.md — 方案 A：暖羊皮纸社论编辑风（Editorial Luxury）

> AI 全栈 UI/UX 工作室 · 17 大开源神器 · Issue No. 01 · 2026
> 一套把「编辑部年鉴 / 杂志封面 / 金融版式宽幅图表」搬到屏幕上的设计语言：**暖羊皮纸底、深林绿主强调、古铜金细线、社论衬线大标题**。
> 与之前两版设计完全区隔：**没有**深色 AI 极光（无紫 / 青 / 靛渐变、无光斑、无霓虹发光），**没有** Teenage Engineering / Apple 硬件手册风（无 Signal Orange `#FF4D00`、无 Apple 灰 `#F5F5F7`、无胶囊按钮堆叠、无硬件规格表 / 条码）。

---

## 1. 设计原则

1. **纸与墨**：所有层级都来自「纸面 → 抬起 folio → 凹槽」三层暖中性色，配 1px 发丝描边（`#DDD4C4`）而非重投影。
2. **一个主强调 + 一个编辑强调**：深林绿 `#1B4332` 只用于主按钮、选中态、焦点环与关键数字；古铜金 `#C5A46D` 只用于章节罗马数字、分隔细线、阅读进度线、图表 TOP 4 等「版式标记」。
3. **衬线做标题，无衬线做正文，等宽做数据**：Hero H1、分区标题、条目 / 卡片标题、引用式大数字用社论衬线；正文用系统无衬线；刊号、星标、编号用等宽 + `tabular-nums`。
4. **版式而非卡片墙**：名录采用非对称 2 列（粘性篇章索引 + 宽幅单列条目），拒绝 3 列均匀 SaaS bento 网格；分区之间用双细线（`border-t-2 border-ink`）与青铜短线建立杂志栏目感。
5. **克制的动效**：Masked Line Reveal、青铜下划线滑动、悬停浮现操作栏、弹簧勾选——都服务于阅读节奏，时长 300–950ms，`cubic-bezier(0.22, 1, 0.36, 1)`，尊重 `prefers-reduced-motion`。

---

## 2. 色彩 Token（CSS 变量驱动浅 / 深色）

### 2.1 浅色 · Warm Parchment（暖羊皮纸）

| Token | Hex | RGB 变量 | 用途 |
| --- | --- | --- | --- |
| `--c-paper` | `#FAF6EE` | `250 246 238` | 页面底色 |
| `--c-surface` | `#FFFDF9` | `255 253 249` | 抬起 folio / 卡片表面 |
| `--c-recessed` | `#F2ECE0` | `242 236 224` | 凹槽 / 代码块 / 输入框底 |
| `--c-ink` | `#161412` | `22 20 18` | 主油墨（正文 / 重线） |
| `--c-muted` | `#5E584F` | `94 88 79` | 次级油墨 / 说明文字 |
| `--c-line` | `#DDD4C4` | `221 212 196` | 发丝描边 |
| `--c-line-strong` | `#BEB29E` | `190 178 158` | 悬停 / 强调描边 |
| `--c-forest` | `#1B4332` | `27 67 50` | 主强调 · 深林绿（按钮 / 选中 / 焦点） |
| `--c-forest-hover` | `#143326` | `20 51 38` | 主强调悬停 |
| `--c-panel` | `#1B4332` | `27 67 50` | 深林绿摘要面板 / 页脚 |
| `--c-bronze` | `#C5A46D` | `197 164 109` | 古铜金（细线 / 章节 / 进度线 / 图表 TOP 4） |
| `--c-bronze-ink` | `#8A6A35` | `138 106 53` | 深青铜（浅底小字高对比，WCAG AA） |
| `--c-ok` | `#166534` | `22 101 52` | 完成态 |

### 2.2 深色 · Evening Study（夜间书房）

| Token | Hex | RGB 变量 | 用途 |
| --- | --- | --- | --- |
| `--c-paper` | `#12100E` | `18 16 14` | 页面底色 |
| `--c-surface` | `#1B1815` | `27 24 21` | 表面 |
| `--c-recessed` | `#24201C` | `36 32 28` | 凹槽 |
| `--c-ink` | `#F2ECE1` | `242 236 225` | 主油墨 |
| `--c-muted` | `#A39A8C` | `163 154 140` | 次级油墨 |
| `--c-line` | `#332D26` | `51 45 38` | 描边 |
| `--c-line-strong` | `#564D41` | `86 77 65` | 悬停描边 |
| `--c-forest` | `#52B788` | `82 183 136` | 主强调 · 鼠尾草森林绿 |
| `--c-forest-hover` | `#68C79A` | `104 199 154` | 主强调悬停 |
| `--c-panel` | `#1E3A2F` | `30 58 47` | 摘要面板 / 页脚 |
| `--c-bronze` | `#C5A46D` | `197 164 109` | 古铜金 |
| `--c-bronze-ink` | `#D2B482` | `210 180 130` | 深底青铜小字 |
| `--c-ok` | `#52B788` | `82 183 136` | 完成态 |

> 森林绿 `#2D6A4F` 作为深色图表的第二森林色阶（`SEGMENT_COLORS` / 图表辅助色）出现。
> **禁止**：紫色 / 青色 / 靛蓝极光渐变、`#FF4D00` / `#FF5A1F` Signal Orange、`#F5F5F7` Apple 灰、霓虹发光、`text-gradient` / `glow-border` 类名。

### 2.3 阴影与圆角

- 圆角：卡片 / 按钮 / 输入框 / Toast 统一 **4px**（`rounded-[4px]`）；代码块 / 小徽标 3px；细节点缀 2px。
- 阴影（纸面级，极克制）：
  - `--shadow-card: 0 1px 0 rgb(22 20 18 / 0.03), 0 1px 3px rgb(22 20 18 / 0.04)`
  - `--shadow-elev: 0 2px 6px rgb(22 20 18 / 0.05), 0 14px 32px -14px rgb(22 20 18 / 0.16)`
  - `--shadow-elev-lg: 0 6px 16px rgb(22 20 18 / 0.08), 0 32px 64px -24px rgb(22 20 18 / 0.28)`
- 纸面颗粒：`body` 上 0.5px 半径、4px 间距的极淡点阵（`rgb(var(--c-ink) / 0.028)`），让暖羊皮纸有轻微手感。

---

## 3. 字体系统

| 角色 | 字体栈 | 用法 |
| --- | --- | --- |
| 社论衬线展示 | `Georgia, "Songti SC", "Noto Serif SC", "Source Han Serif CN", "Noto Serif CJK SC", "Noto Serif CJK KR", "STSong", "SimSun", serif` | Hero H1、分区 H2、条目 / 弹窗标题、封面与面板大数字、罗马数字篇章标记 |
| 系统无衬线 | `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", "WenQuanYi Zen Hei", system-ui, sans-serif` | 正文、按钮、表单、导航 |
| 等宽数据 | `ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace` | 刊号（`ISSUE NO. 01 · 2026`）、索引编号（`01`–`17`）、星标、`tabular-nums` 数字、代码块、小标（eyebrow） |

- **零外部 Google Fonts `<link>`**。字体栈全部是系统字体，无外网请求，Mini-app 离线可用、零网络告警。
- 标题气质：大字号、正常字重（400–700）、轻微负字距（`tracking-[-0.015em]`）、行高 1.12–1.18；英文 / 数字用斜体衬线（`italic`）作编辑强调（如 `AI 前端工具年鉴`、`No. 01`、`I.`）。

---

## 4. 版式与组件规范

### 4.1 导航 Navbar（社论报头）与阅读进度线

- **阅读进度线**：视口最顶部 `fixed` 2px 古铜金 `#C5A46D`，宽度随页面滚动进度（Motion `useScroll` + `useSpring`，`scaleX`，`origin-left`）。
- **报头条**：暖羊皮纸半透明（`bg-paper/90 backdrop-blur-md`）+ 底部 1px 发丝线；桌面高度 64px。
  - 左：44px 深林绿方形衬线徽标「17」+ 衬线站名 + 等宽大写字距刊号 `ISSUE NO. 01 · 2026`。
  - 中（`md+`）：四个文字链接（01 全景概览 / 02 神器导航 / 03 套件组合器 + 深林绿计数块 / 04 互动实验室），激活项为 **2px 青铜下划线**，悬停淡入 `line-strong` 下划线。
  - 右：GitHub 图标按钮（`lg+`）、双段主题切换（太阳 / 月亮，4px 圆角方框）、**深林绿矩形 CTA**（`组合我的套件 →`，4px 圆角，箭头悬停右滑 4px）。
  - 移动端：下方附加可横向滚动的文字导航行（同样带青铜下划线）。

### 4.2 Hero（杂志封面）

- 结构自上而下居中：**双细线报头**（`VOL. XVII · 17 TOOLS` / `AI 全栈 UI/UX 工作室 · 年鉴` / `ISSUE NO. 01 · DEC 2026`）→ 青铜小标 `THE EDITORIAL EDITION — 2026` → **大号衬线 H1（两行，Masked Line Reveal）** → 社论导语 → **矩形深林绿主 CTA**（→ 箭头悬停右滑 4px）+ 古铜金下划线文字次按钮 → 青铜底线 → 数字题记（`17` / `04` / `118.2万` / `100%`）→ **四栏社论目录条**。
- **Masked Line Reveal**：每一行由 `overflow: hidden` 遮罩包裹，内层从 `y: 112%` 滑入到 `0`，`duration 0.95s`，逐行延迟 0.17s，`cubic-bezier(0.22, 1, 0.36, 1)`。
- **Editorial Index Strip**：顶部 `2px ink` 粗线；`grid-cols-2 lg:grid-cols-4`，每格包含 `CHAPTER 0X` 小标、衬线标题 `I. 审美规范` / `II. 原型组件` / `III. 交互动效` / `IV. 浏览器验收`、件数与星标、`翻阅本章 →`；悬停纸面抬起 + 底部青铜线展开；点击直接按篇章筛选并滚动到名录。
- 背景：极淡的稿纸横线（32px 间隔）向下渐隐遮罩。

### 4.3 分区标题 SectionHeading

`No. 01`（衬线斜体青铜）→ 7px 青铜短线 → 等宽大写栏目名 → 1px 发丝线延伸 → 右端 `AI UI/UX STUDIO · ISSUE 01`；下方衬线 H2（30–40px，粗体）与 2 行以内次级油墨导语。

### 4.4 全景概览与 Recharts（金融版式宽幅图表）

- 左侧 `card-surface` folio 卡片：内顶 `2px ink` 粗线分栏、`FIGURE 01 · STAR INDEX` 青铜小标、衬线 `星标分布`、图例（古铜金 = TOP 4，深林绿 = 其余 13）。
- Recharts 横向柱状图：`barSize 11`、1px 圆角、轨道为极淡墨色；柱色 **TOP 4 `#C5A46D`（古铜金）**、其余 **`#1B4332`（深林绿，深色模式 `#52B788`）**；等宽 01–17 轴标签；纸面 Tooltip；底注 `SOURCE · GITHUB REST API · VERIFIED 2026-12-20` / `BRASS = TOP 4 · FOREST = REMAINING 13`。
- 右侧：累计星标 folio 卡（顶 2px 青铜线、衬线大数字 `118.2万+`、四段占比条 + 图例百分比）+ `CHAPTERS · 阶段覆盖` 卡片（I–IV 可点击筛选，选中为深林绿边框 + 森林绿罗马数字块）。

### 4.5 神器名录 Directory（非对称 2 列杂志流）

- 布局：`lg:grid-cols-[288px_minmax(0,1fr)]`，左侧 **`lg:sticky lg:top-24`** 篇章索引，右侧 **宽幅单列社论条目流**（`space-y-3.5`），**不使用 3 列均匀 SaaS 网格**。
- 左侧粘性索引：
  - 顶部 `2px ink` 线 + 衬线标题 `篇章索引` + `CONTENTS` 小标。
  - 篇章筛选：`All 全部 17` + 四个章节（罗马数字斜体 + 中文篇章名 `审美规范 / 原型组件 / 交互动效 / 浏览器验收` + 英文小标 + 等宽件数）。第 III 章副标包含「微交互 · Motion & Interactions」，对应 `微交互` 阶段。
  - `Search · 检索`（`aria-label="搜索开源神器"`，`/` 聚焦、`Esc` 清空）、`Sort · 排序` 下拉（推荐顺序 / 星标从高到低 / 名称排序）、结果计数与 `清除筛选`、快捷键提示。
- 右侧 **ToolCard 宽幅条目**（folio 卡片）：
  - 左侧 76px folio 栏（桌面）：古铜金衬线斜体编号 `01`–`17`、`DOC NO.`、底部森林绿罗马章节号 + `CH. X`。
  - 主内容：深林绿小图标方块 + `CHAPTER I / 审美规范 · LICENSE` 小标 + 右上角等宽星标；衬线 H3 标题 + 英文名；摘要；`#标签`；凹槽安装命令行 + 复制按钮。
  - 页脚行：左侧常驻 folio 信息 `No. 01 · MIT · ★ 165,857`；右侧 **悬停显现的操作栏**（`查看详情`、`加入套件 / 已加入套件`、GitHub 图标），键盘聚焦（`focus-within`）与触屏端始终可见，已选中条目始终显示。
  - 悬停：顶部 2px 青铜线自左展开（选中态为常驻深林绿线）、描边加深、轻微抬起。
- 空状态：`没有找到匹配的神器` + `清除筛选` 按钮。

### 4.6 专栏点单清单 Stack Builder（Bespoke Menu）

- 顶部 4 张 **MENU 预设**卡（`MENU · P-01`…`P-04`）：衬线预设名、图标方块、说明、件数；激活态深林绿边框 + 右上角绿色 `已点` 徽标 + 底部 2px 青铜滑条（Motion `layoutId`）。
- 左侧 **点单单页（Order Sheet）**：`ORDER SHEET · 点单单页` + 衬线 `挑选你的神器` + `已选 n / 17 件` + `清空`；按四个篇章分组（罗马数字 + 篇章名 + 计数），条目为 **4px 方框复选框**（选中 `bg-forest` + 纸色勾号弹簧动画）、名称、场景 · 类型、星标。
- 右侧 **深林绿点单摘要面板**（`bg-panel`）：顶部 2px 青铜线、`BESPOKE ORDER · 专栏点单摘要`、`实时同步` 脉冲徽标、衬线大数字 `n / 17 件已点`、已选神器 chip（带罗马章节号）。其下为纸面输出区：① 安装命令（`npm install` + Skills / 脚手架命令）② AI Coding Prompt（给 Codex / Claude / Cursor），均带一键复制并触发 Sonner Toast；底部 `一键复制 AI Coding Prompt` 主按钮。空状态保留 `还没有选择任何神器`。

### 4.7 互动实验室 Playground（folio 容器）

- 三个暖羊皮纸 folio 卡片（`card-surface` + 顶部 2px 青铜线）：`LAB 01 // SONNER`、`LAB 02 // MOTION`、`LAB 03 // DND-KIT`。
- **Sonner**：真实四类 Toast（成功 / 信息 / 加载 → 成功 / 错误），代码块实时显示调用代码 + 复制。
- **Motion**：社论标签页式筛选（青铜下划线 `layoutId` 滑动）；4px 圆角弹簧开关（深林绿开启态）；4 张 `group cursor-default` 演示卡（悬停 / 筛选弹簧重排，深林绿与古铜金两种色块）；参数代码行随开关切换 `stiffness 320 · damping 22 · mass 0.8` / `duration 0.15s · linear`。
- **dnd-kit**：四阶段看板列（鼠标 / 触屏 / 键盘拖拽，`aria-label="拖拽重排：…"`），罗马数字阶段徽标，`恢复默认顺序` 按钮，顺序持久化至 `localStorage`。

### 4.8 工具档案弹窗 ToolModal

- 遮罩 `#161412/55` + 轻微模糊；面板 4px 圆角 folio 卡、顶部 2px 青铜线、`TOOL DOSSIER // CH. I · 审美规范` 顶栏 + `NO. 01 / 17`。
- 衬线大标题 + 深林绿章节 chip + 星标 / License / GitHub 链接；`WHY THIS ONE // 为什么选它` 左侧深林绿竖线框（方形勾选）；`#标签`；`INSTALL // 安装命令` 与 `SNIPPET // 最小示例` 代码块 + 复制；底部 `GitHub 仓库` 与 `加入我的套件 / 已在套件中（点击移除）`。

### 4.9 页脚 Footer（Colophon）

深林绿面板（深色模式 `#1E3A2F`）顶部 2px 古铜金线：衬线斜体「17」方章、衬线站名、`ISSUE NO. 01 · 2026 · THE EDITORIAL EDITION`、基座模板 MIT 致谢、`COLOPHON · S/N 2026-1220-UIUX17 · REV 1.0`、两列页脚导航（衬线斜体编号 01–04 + 青铜下划线悬停）、`Made with ♥ for jart` 与 `回到顶部` 按钮。

---

## 5. 动效清单

| 动效 | 实现 | 参数 |
| --- | --- | --- |
| Masked Line Reveal（Hero H1） | Motion 内层 `y: 112% → 0` + 遮罩 | 0.95s，延迟 0.15 / 0.32s，`[0.22, 1, 0.36, 1]` |
| 顶部阅读进度线 | `useScroll` + `useSpring` · `scaleX` | stiffness 240 · damping 40 · mass 0.4 |
| CTA 箭头右滑 4px | CSS `.btn-primary:hover .cta-arrow` | `translateX(4px)`，0.3s |
| 导航 / 筛选 / 主题 / 提示条 | 底边青铜线过渡或 Motion `layoutId` | 0.3s ease-editorial / 弹簧 |
| 条目悬停揭示 | `group-hover` + `focus-within` 透明度 / 位移 | 0.3s，仅桌面悬停隐藏 |
| 勾选弹簧 | Motion `scale 0.4 → 1` | stiffness 520 · damping 26 |
| 弹窗入场 | `animate-modal-in` | 0.34s，translateY 14px + scale 0.985 |
| 卡片 / 筛选重排 | Motion `layout` + `AnimatePresence` | spring 320 / 22 / 0.8 或 linear 0.15s |
| 拖拽 | dnd-kit `rectSortingStrategy` | 鼠标 6px 激活距离 / 键盘空格 + 方向键 |

所有过渡均使用 `cubic-bezier(0.22, 1, 0.36, 1)`（Tailwind `ease-editorial`）；`prefers-reduced-motion: reduce` 时降级为 0.01ms。

---

## 6. Mini-app 与可访问性

- `<html lang="zh-CN" data-wide>`；`<title>AI UI/UX 工作室 · 17大开源神器</title>`。
- `body { padding-bottom: env(safe-area-inset-bottom); }` 内联于 `index.html`；`viewport-fit=cover`。
- `theme-color`：浅色 `#FAF6EE` / 深色 `#12100E`；首帧前内联脚本恢复主题，避免闪白。
- **零外部 Google Fonts `<link>`**。
- 语义角色：导航 `aria-label="页面分区"`、弹窗 `role="dialog" aria-modal`、`aria-pressed` / `aria-checked` / `aria-current`、拖拽手柄 `aria-label`、图标按钮 `aria-label`、`:focus-visible` 2px 深林绿焦点环。

---

## 7. 验收要点（Playwright）

`/workspace/scan-work/pw/verify.cjs` 共 **67 项断言**（0 console error），其中设计 token 断言：

- 浅色：`body` 背景 `#FAF6EE`（`rgb(250, 246, 238)`）、`.btn-primary` 背景 `#1B4332`（`rgb(27, 67, 50)`）、`.card-surface` 背景 `#FFFDF9`（`rgb(255, 253, 249)`）、摘要面板 `#1B4332`。
- 深色：`body` 背景 `#12100E`（`rgb(18, 16, 14)`）、`.btn-primary` 背景 `#52B788`（`rgb(82, 183, 136)`）、`.card-surface` 背景 `#1B1815`（`rgb(27, 24, 21)`）、摘要面板 `#1E3A2F`。
- 阅读进度线：`fixed`、高 2px、背景 `#C5A46D`（`rgb(197, 164, 109)`）。
- 衬线字体栈包含 `Georgia` / `Songti SC` / `Noto Serif SC`。
- Hero Masked Line Reveal 行数 ≥ 2、四栏目录条含 `I.`–`IV.` 与四个篇章名。
- Navbar 含 `ISSUE NO. 01 · 2026` 与衬线徽标。
- 名录桌面端 `aside` 为 `position: sticky` 且含 I–IV；条目宽幅单列（宽 > 600px 且纵向堆叠）。
