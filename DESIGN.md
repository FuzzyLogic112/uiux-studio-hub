# DESIGN.md — 三合一实时换肤设计系统（3-in-1 Live Design System Switcher）

> AI 全栈 UI/UX 工作室 · 17 大开源神器 · Issue No. 01 · 2026 · **3-Style Live Edition**
> 在同一个交互式导航站里集成 **3 套完整视觉语言 × 浅 / 深 2 主题 = 6 种组合**，通过导航栏的三段式切换器实时换肤，全部功能（17 件神器、Recharts、套件组合器、Sonner、dnd-kit、Motion）保持 100% 完整。

| # | `data-style` | 风格 | 一句话气质 | 浅色 | 深色 |
| --- | --- | --- | --- | --- | --- |
| 1 | `editorial`（默认） | 🏛️ 社论编辑风 · **Editorial Luxury** | 暖羊皮纸杂志年鉴：衬线大标题、深林绿 + 古铜金、4px 微倒角 | Warm Parchment | Evening Study |
| 2 | `hardware` | 📓 工程手册风 · **Teenage Engineering × Apple.com** | 系统无衬线 + `01–17` 等宽徽章、Signal Orange、胶囊按钮、`rounded-2xl` 发丝卡 | Industrial Paper | Night Bench |
| 3 | `aurora` | 🌌 极光暗黑风 · **Aurora Dark** | 深空紫青极光网格、渐变展示大标题、`rounded-xl` 玻璃拟态与紫青光晕 | Clean Light | Deep Space（默认） |

---

## 1. 换肤架构

- **根属性**：`<html lang="zh-CN" data-wide data-style="editorial|hardware|aurora">` + 既有 `html.dark` 类。
- **持久化**：`localStorage` 键 `uiux_hub_style`（风格）与 `uiux-theme`（浅 / 深色）；`index.html` 内联首帧脚本同时恢复两者，避免闪白 / 闪风格。
- **Token 层**：`src/index.css` 的 `@layer base` 按 `html[data-style=…]` 与 `html[data-style=…].dark` 定义 6 组 CSS 变量；Tailwind 颜色 / 圆角 / 阴影 / 展示字体全部读取变量：
  - 颜色：`--c-paper / surface / recessed / ink / muted / line / line-strong / forest / forest-hover / panel / bronze / bronze-ink / ok / on-accent / panel-ink / panel-accent`
  - 形状：`--radius-card / btn / chip / code`
  - 字体：`--font-display`（`font-serif` 与 `.font-display` 均指向它）
  - 阴影：`--shadow-card / elev / elev-lg`
- **风格覆盖层**：`index.css` 底部按 `html[data-style='hardware']` / `html[data-style='aurora']` 写专属规则（按钮高光、网格 / 极光背景、玻璃化、渐变标题、等宽索引徽章等），互不影响。
- **JS 联动**：`useStyle()` 驱动 `data-style` 与 `localStorage`；`Overview` 根据 `styleId × isDark` 切换 Recharts 配色；`StackBuilder`、`Footer`、`Toaster` 全部读取语义 token（`bg-panel / text-panel-ink / text-panel-accent / text-on-accent / var(--radius-card)`），Sonner Toast 自动反映当前风格的表面、文字、描边、圆角、阴影与玻璃模糊。
- **切换器**：`StyleSwitcher` 三段式控件（🏛️ 社论 / 📓 手册 / 🌌 极光），Motion `layoutId` 弹簧滑块指示器；桌面顶栏 `lg+`（`xl+` 显示文字标签），移动 / 平板菜单行 `<lg` 始终显示完整标签。

---

## 2. 三套风格 Token

### 2.1 🏛️ Editorial Luxury（默认 · `editorial`）

#### 浅色 · Warm Parchment（暖羊皮纸）

| Token | Hex | 用途 |
| --- | --- | --- |
| `--c-paper` | `#FAF6EE` | 页面底色（0.5px 纸面颗粒） |
| `--c-surface` | `#FFFDF9` | 抬起 folio / 卡片表面 |
| `--c-recessed` | `#F2ECE0` | 凹槽 / 代码块 / 输入框 |
| `--c-ink` | `#161412` | 主油墨 |
| `--c-muted` | `#5E584F` | 次级油墨 |
| `--c-line` / `--c-line-strong` | `#DDD4C4` / `#BEB29E` | 发丝描边 / 强调描边 |
| `--c-forest` / `--c-forest-hover` | `#1B4332` / `#143326` | 深林绿主强调 |
| `--c-panel` | `#1B4332` | 深林绿摘要面板 / 页脚（`--c-panel-ink #F7F2E9`、`--c-panel-accent #C5A46D`） |
| `--c-bronze` / `--c-bronze-ink` | `#C5A46D` / `#8A6A35` | 古铜金版式标记 / 浅底高对比青铜小字 |
| `--c-on-accent` | `#FAF6EE` | 主强调按钮上的纸色文字 |

#### 深色 · Evening Study（夜间书房）

`paper #12100E` · `surface #1B1815` · `recessed #24201C` · `ink #F2ECE1` · `muted #A39A8C` · `line #332D26` · `line-strong #564D41` · `forest #52B788`（hover `#68C79A`）· `panel #1E3A2F` · `bronze #C5A46D` · `bronze-ink #D2B482` · `ok #52B788` · `on-accent #12100E`。

- **字体**：展示字体栈 `Georgia, "Songti SC", "Noto Serif SC", "Source Han Serif CN", … serif`；正文系统无衬线；数据 / 刊号等宽 `tabular-nums`。
- **控件**：`4px` 微倒角矩形按钮（深林绿底、箭头悬停右滑 4px）；4px folio 卡片 + 1px 发丝描边；报头双细线、青铜下划线导航、2px 古铜金阅读进度线。
- **图表**：TOP 4 古铜金 `#C5A46D`，其余深林绿（深色 `#52B788`）。

### 2.2 📓 Hardware Manual（`hardware` · Teenage Engineering × Apple.com）

#### 浅色 · Industrial Paper

| Token | Hex | 用途 |
| --- | --- | --- |
| `--c-paper` | `#F5F5F7` | 工业纸底 + 48px 工程坐标网格 |
| `--c-surface` | `#FFFFFF` | 干净表面 |
| `--c-recessed` | `#E8E8ED` | 凹槽 / 输入 / 徽章底 |
| `--c-ink` | `#1D1D1F` | 主墨色 |
| `--c-muted` | `#6E6E73` | 次级文字 |
| `--c-line` / `--c-line-strong` | `#D2D2D7` / `#A1A1A6` | 发丝描边 / 强调描边 |
| `--c-forest` / `--c-forest-hover` | `#FF4D00` / `#E04100` | Signal Orange 主强调 |
| `--c-panel` | `#1D1D1F` | 石墨摘要面板（`--c-panel-ink #F5F5F7`、`--c-panel-accent #FF6A33`） |
| `--c-bronze` / `--c-bronze-ink` | `#FF4D00` / `#B03400` | 进度线 / 浅底高对比橙色小字 |
| `--c-on-accent` | `#111113` | 橙底深色字（对比度 5.7:1） |

#### 深色 · Night Bench

`paper #000000` · `surface #1D1D1F` · `recessed #2C2C2E` · `ink #F5F5F7` · `muted #A1A1A6` · `line #38383A` · `line-strong #636366` · `forest #FF5A1F`（hover `#FF703D`）· `panel #111113` · `bronze #FF5A1F` · `bronze-ink #FF8A5B` · `ok #30D158` · `on-accent #111113`（对比度 6.0:1）。

- **字体**：`--font-display` 切换为系统无衬线 `-apple-system, BlinkMacSystemFont, "SF Pro Display", …`；`italic` 归零，标题紧字距（-0.035em）。
- **控件**：`--radius-btn: 9999px` 胶囊 CTA（顶部镜面高光 `inset 0 1px 0 rgb(255 255 255 / .5)` + 橙色谱光，`active:scale(0.97)`）；`--radius-card: 16px`（`rounded-2xl`）发丝描边卡片；`01–17` 等宽胶囊索引徽章（`.folio-index`，monospace + tabular-nums）。
- **图表**：TOP 4 Signal Orange（浅 `#FF4D00` / 深 `#FF5A1F`），其余 Graphite（浅 `#1D1D1F` / 深 `#A1A1A6`）。
- **背景 / 进度线**：48px 纯 CSS 工程坐标网格；2px Signal Orange 阅读进度线。

### 2.3 🌌 Aurora Dark（`aurora`）

#### 深色 · Deep Space（默认观感）

| Token | Hex | 用途 |
| --- | --- | --- |
| `--c-paper` | `#07070D` | 深空底色 + 纯 CSS 径向极光网格 |
| `--c-surface` | `#11111B` | 玻璃表面（实际渲染 `rgb(17 17 27 / .75)` + `backdrop-blur(18px)`） |
| `--c-recessed` | `#171725` | 凹槽 / 代码块 |
| `--c-ink` | `#F8FAFC` | 主文字 |
| `--c-muted` | `#94A3B8` | 次级文字 |
| `--c-line` / `--c-line-strong` | `#334155` / `#525F83` | 描边 |
| `--c-forest` / `--c-forest-hover` | `#7C3AED` / `#8B5CF6` | 紫罗兰主强调（白字对比 5.7:1） |
| `--c-panel` | `#11111B` | 深空面板（叠加紫 / 青径向光晕；`--c-panel-ink #F8FAFC`、`--c-panel-accent #A78BFA`） |
| `--c-bronze` / `--c-bronze-ink` | `#8B5CF6` / `#C4B5FD` | 紫色版式标记 / 高对比淡紫小字 |
| `--c-on-accent` | `#FFFFFF` | 主按钮白字 |

#### 浅色变体 · Clean Light

`paper #F6F7FE`（更淡的紫青径向光晕）· `surface #FFFFFF`（实际 `rgba(255,255,255,.75)` 玻璃）· `recessed #EDEFFA` · `ink #0F172A` · `muted #475569` · `line #D0D6E8` · `line-strong #A3AECC` · `forest #7C3AED`（hover `#6D28D9`）· `panel #1E1B4B` · `bronze #8B5CF6` · `bronze-ink #6D28D9` · `ok #059669` · `panel-accent #22D3EE`。

- **背景**：纯 CSS 三重径向渐变极光网格（紫 `#8B5CF6` / 青 `#06B6D4`），零外部图片、零外部字体。
- **展示标题**：`#top h1` 渐变文字（深色 `#F8FAFC → #C4B5FD → #67E8F9`；浅色 `#1E1B4B → #7C3AED → #0E7490`），`background-clip: text` + 透明填充。
- **控件**：`--radius-card: 12px`（`rounded-xl`）玻璃拟态卡（`backdrop-blur` + 紫 / 青描边光晕阴影 `--shadow-card/elev/elev-lg`）；主按钮紫罗兰渐变 + 紫青光晕；阅读进度线紫 → 青渐变；Toast 玻璃化（`rgb(17 17 27 / .9)` + blur）。
- **图表**：TOP 4 青色（深 `#06B6D4` / 浅 `#0891B2`），其余紫罗兰（深 `#8B5CF6` / 浅 `#7C3AED`）。

---

## 3. 圆角与阴影 Token

| Token | editorial | hardware | aurora |
| --- | --- | --- | --- |
| `--radius-card` | 4px | 16px | 12px |
| `--radius-btn` | 4px | 9999px（胶囊） | 10px |
| `--radius-chip` | 3px | 9999px（胶囊） | 8px |
| `--radius-code` | 3px | 12px | 10px |
| `--shadow-card` | 纸面微投影 | 苹果式轻投影 | 紫 / 青描边光晕（深色带暗投影） |
| `--shadow-elev` | 纸面抬起 | 18px 扩散投影 | 紫 / 青 32px 光晕 + 暗投影 |

所有组件通过语义类（`.card-surface` / `.btn-primary` / `.btn-ghost` / `.key-sm` / `.icon-btn` / `.code-surface` / `.chip`）与 `rounded-card / btn / chip / code` 工具类自动继承。

---

## 4. 版式与组件规范（三风格共享结构，外观由 Token 驱动）

1. **Navbar 报头**：左侧「17」徽标（editorial 4px 方形衬线 / hardware 圆形橙底黑字 / aurora 紫色圆角）+ 站名 + `ISSUE NO. 01 · 2026`；中部 4 个分区链接（01–04）；右侧 **3 选项风格切换器** + GitHub + 浅 / 深色双段开关 + 主 CTA；`<lg` 在移动 / 平板菜单行提供同样的 3 选项切换器（带 `STYLE` 标签）。视口顶部 2px 阅读进度线（古铜金 / 信号橙 / 紫青渐变）。
2. **Hero 杂志封面**：双细线报头 → 小标 → 两行 Masked Line Reveal 大标题（editorial 衬线 / hardware 系统无衬线 / aurora 渐变文字）→ 导语 → 主 CTA + 文字次按钮 → 数字题记 `17 / 04 / 118.2万 / 100%` → 四栏篇章目录条 `I. 审美规范 / II. 原型组件 / III. 交互动效 / IV. 浏览器验收`。稿纸横线只在 editorial 显示，hardware 用工程网格，aurora 用极光径向网格。
3. **全景概览 Overview**：Recharts 横向柱状图（01–17 等宽轴标签、`barSize 11`、悬浮 Tooltip）颜色随风格 × 主题动态切换；右侧累计星标 folio 卡 + 四段占比条 + 章节覆盖卡。
4. **神器名录 Directory**：桌面端非对称 2 列（粘性篇章索引 + 宽幅单列 17 条目）；`/` 聚焦搜索、`Esc` 清空、排序；ToolCard 左侧 folio 编号（hardware 为 `01–17` 等宽胶囊徽章 `.folio-index`）、`查看详情` 弹窗（安装命令 / 最小示例 / 亮点 / 加入套件）。
5. **专栏点单清单 Stack Builder**：4 个 MENU 预设 + 4 篇章复选清单 + 右侧摘要面板。摘要面板使用 `bg-panel / text-panel-ink / text-panel-accent`，随风格切换为深林绿、石墨橙、深空紫青；输出 npm 安装命令与 AI Coding Prompt（含「先复用，不从零造轮子」原则），所有复制操作触发 Sonner Toast。
6. **互动实验室 Playground**：Sonner 四类 Toast、Motion 弹簧卡片（筛选重排 + 弹簧 / 线性开关）、dnd-kit 四阶段工作流看板（鼠标 / 触屏 / 键盘拖拽 + 持久化）。
7. **页脚 Colophon**：`bg-panel` + `panel-ink / panel-accent`，随风格变化（深林绿 / 石墨橙 / 深空紫青）。
8. **可访问性**：风格切换器按钮带 `aria-pressed`、`data-style-option`、`aria-label` 全称；浅 / 深色切换按钮保持既有 `aria-label`；所有 6 种组合正文 / 主按钮 / 摘要面板对比度均 ≥ 4.5:1（见验收）。

---

## 5. 动效清单

| 动效 | 实现 | 参数 |
| --- | --- | --- |
| Hero 标题 Masked Line Reveal | Motion 内层 `y: 112% → 0` + 遮罩 | 0.95s，延迟 0.15 / 0.32s，`[0.22, 1, 0.36, 1]` |
| 阅读进度线 | `useScroll` + `useSpring` · `scaleX` | stiffness 240 · damping 40 · mass 0.4 |
| 风格切换滑块 | Motion `layoutId="style-thumb-desktop" / "style-thumb-mobile"` | spring 480 / 34 / 0.7 |
| CTA 箭头右滑 4px | `.btn-primary:hover .cta-arrow` | `translateX(4px)`，0.3s |
| 工程手册按压缩放 | `html[data-style='hardware'] .btn-primary:active` 等 | `scale(0.97)`，120ms |
| 条目悬停揭示 / 勾选弹簧 / 弹窗入场 | 既有 Motion + CSS | 0.3s ease-editorial / spring 520·26 / 0.34s |
| Motion 卡片重排 / dnd-kit 拖拽 | Motion `layout` + `AnimatePresence` / `rectSortingStrategy` | spring 320 / 22 / 0.8 或 linear 0.15s |

`prefers-reduced-motion: reduce` 时全部降级为 0.01ms。

---

## 6. Mini-app 与可访问性

- `<html lang="zh-CN" data-wide data-style="editorial">`；`<title>AI UI/UX 工作室 · 17大开源神器</title>`。
- `body { padding-bottom: env(safe-area-inset-bottom); }` 内联于 `index.html`；`viewport-fit=cover`。
- `theme-color`：浅色 `#FAF6EE` / 深色 `#12100E`；首帧前内联脚本恢复主题与风格。
- **零外部 Google Fonts `<link>`、零外部图片**；极光背景 / 网格 / 渐变全部纯 CSS。
- `vite.config.ts` 保持 `base: './'`，`dist/` 可部署到 GitHub Pages 任意子路径。
- 语义角色：导航 `aria-label="页面分区"`、风格切换 `role="group" aria-label="设计风格切换"`、弹窗 `role="dialog" aria-modal`、`aria-pressed` / `aria-checked` / `aria-current`、`:focus-visible` 焦点环（`ring-forest`）。

---

## 7. 验收要点（Playwright）

`/workspace/scan-work/pw/verify.cjs` 共 **115 项断言**（桌面 1440×900 + 移动 390×844，0 console error），设计 token 断言覆盖：

- **Editorial**：深 / 浅主题 token、古铜金进度线、衬线字体栈、非对称 2 列、面板色、图表配色（古铜金 + 森林绿）、4px 圆角、非渐变标题、对比度。
- **Hardware**：深 / 浅 token（`#000`/`#1D1D1F`/`#FF5A1F`；`#F5F5F7`/`#FFFFFF`/`#FF4D00`）、系统无衬线字体、胶囊按钮 9999px + 镜面高光 + `scale(0.97)` 规则、16px 卡片、等宽 `.folio-index` 徽章、工程网格背景、信号橙进度线、图表橙 / 石墨配色、深色底黑字对比度。
- **Aurora**：深 / 浅 token（`#07070D`/`#11111B`/`#7C3AED`；`#F6F7FE`/`#FFFFFF`/`#7C3AED`）、径向极光背景、紫青渐变进度线、渐变标题（`background-clip: text`）、12px 玻璃卡 + `backdrop-blur` + 紫青光晕、深空面板、图表青 / 紫配色、Toast 玻璃化、对比度。
- **切换与持久化**：`editorial → hardware → aurora → editorial` 全链路；`localStorage uiux_hub_style` 写入与刷新恢复；主题切换时风格保持；移动端菜单切换器 3 选项并全程无横向溢出 / 不遮挡 Hero 报头。
- **功能回归**：17 张卡片、搜索 / 筛选 / 排序、详情弹窗、4 预设、复制、Sonner 四类 Toast、Motion、dnd-kit 鼠标 + 键盘拖拽、导航定位（top=128）、移动端弹窗与组合器输出。
