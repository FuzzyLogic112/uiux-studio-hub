# AI 全栈 UI/UX 工作室 · 17 大开源神器导航与组合生成器

> 一本可交互的 **AI 前端工具年鉴**：按「审美规范 → 原型组件 → 交互动效 → 浏览器验收」四个篇章筛选 17 件开源神器，一键组合成你的 AI 前端套件，并实时生成安装命令与可直接粘贴给 Codex / Claude / Cursor 的 AI Coding Prompt。
>
> ✨ **三合一实时换肤版（3-in-1 Live Design System Switcher）**：同一页面内置 3 套完整视觉风格 × 浅 / 深 2 主题，在导航栏一键实时切换并持久化，17 件工具、Recharts、套件组合器、Sonner、dnd-kit、Motion 全部功能保持 100% 完整。

本项目基于开源模板 **[dambrubaba/directory-boilerplate](https://github.com/dambrubaba/directory-boilerplate)**（MIT License）二次开发，遵循「先复用，不从零造轮子」原则：沿用了它的 React 18 + Vite 5 + TypeScript + Tailwind CSS + lucide-react 脚手架、深浅色主题切换、搜索 / 分类筛选结构与目录组件思路，并在此基础上重做了视觉与全部交互功能。

完整设计规范见 [`DESIGN.md`](./DESIGN.md)。

---

## 🎨 三合一设计风格切换器

导航栏（桌面顶栏 `lg+`、移动 / 平板菜单行 `<lg`）内置紧凑三段式切换器：**🏛️ 社论 / 📓 手册 / 🌌 极光**，带 Motion 弹簧滑块指示器。切换写入 `<html data-style="…">` 并持久化到 `localStorage`（键 `uiux_hub_style`），与浅 / 深色开关（`uiux-theme`）自由组合成 6 种界面，全部保持高对比（≥ 4.5:1）与清晰可读：

| 风格 | `data-style` | 浅色 | 深色 | 视觉签名 |
| --- | --- | --- | --- | --- |
| 🏛️ 社论编辑风 · Editorial Luxury（默认） | `editorial` | `#FAF6EE` 暖羊皮纸 / `#FFFDF9` folio / `#161412` 墨 / **深林绿 `#1B4332`** + **古铜金 `#C5A46D`** | `#12100E` 夜间书房 / `#1B1815` / `#F2ECE1` / **鼠尾草绿 `#52B788`** | 社论衬线大标题、`4px` 微倒角矩形 CTA（箭头右滑）、报头双细线、2px 古铜金阅读进度线、纸面颗粒 |
| 📓 工程手册风 · TE × Apple.com | `hardware` | `#F5F5F7` 工业纸 + 工程坐标网格 / `#FFFFFF` / `#1D1D1F` / **Signal Orange `#FF4D00`** | `#000000` 夜间工作台 / `#1D1D1F` / `#F5F5F7` / **`#FF5A1F`** | 系统无衬线 + `01–17` 等宽胶囊索引徽章、苹果式 `rounded-full` 胶囊 CTA（顶部镜面高光 + `active:scale(0.97)`）、`rounded-2xl` 16px 发丝卡片 |
| 🌌 极光暗黑风 · Aurora Dark | `aurora` | `#F6F7FE` 洁净浅色 + 淡紫青光晕 / 白玻璃卡 | `#07070D` 深空 / `#11111B` 玻璃 / `#F8FAFC` / **紫罗兰 `#8B5CF6` + 青 `#06B6D4`** | 纯 CSS 径向极光网格背景、渐变展示大标题、`rounded-xl` 12px 玻璃拟态卡片（`backdrop-blur` + 紫青光晕）、紫青渐变进度线 |

**Token 驱动全站联动**：所有颜色 / 圆角 / 阴影 / 展示字体都是 CSS 变量，由 `html[data-style=…]` × `html.dark` 的 6 组 token 实时驱动——

- **Recharts** 柱色随风格切换：古铜金 / 森林绿（editorial）→ 信号橙 / 石墨（hardware）→ 青 / 紫（aurora）；
- **Stack Builder 摘要面板**（`bg-panel` + `panel-ink` + `panel-accent`）随风格切换：深林绿 → 石墨橙 → 深空紫青光晕；
- **Sonner Toast** 读取当前风格 token：表面、文字、描边、圆角、阴影、玻璃模糊全部动态生效；
- 页脚 Colophon、弹窗、按钮、徽章、代码块、卡片圆角同步换肤。

---

## ✨ 功能一览

| 模块 | 说明 |
| --- | --- |
| 🎨 3-in-1 实时换肤 | 导航栏三段式切换器（🏛️ 社论 / 📓 手册 / 🌌 极光）+ 浅 / 深色切换，6 种组合全部高对比；首帧恢复不闪烁；持久化于 `localStorage` |
| 📊 全景概览 | Recharts 星标分布宽幅图表（17 件神器按 GitHub Stars 降序、悬浮 Tooltip、柱色随风格动态换肤）+ 累计星标占比条 + 四篇章覆盖卡片（点击直接筛选导航） |
| 🔍 神器名录 | 桌面端非对称 2 列版式：左侧粘性 **篇章索引**（I–IV）+ 即时搜索（按 `/` 聚焦、`Esc` 清空）+ 排序；右侧宽幅条目（编号徽章、标题、摘要、星标、悬停显现的快捷加入 / 详情操作）、详情弹窗（亮点、适用场景、安装命令、最小示例） |
| 🧾 专栏点单清单 | 17 件工具自由勾选 + 4 个 MENU 预设（极速落地页 / 后台管理系统 / AI 审美评审 / 全套满配）；动态摘要面板 + 实时生成 `npm install` 与 `npx` 安装命令、AI Coding Prompt（内置 jart 的「先复用再动手」全局规则）；所有代码块一键复制 + Sonner Toast 反馈 |
| 🕹 微交互实验室 | ① 真实 **Sonner** Toast 演示（成功 / 信息 / 加载→成功 / 错误）② 真实 **Motion** 弹簧物理卡片（悬停 + 筛选重排，弹簧开关切换线性对比）③ 真实 **dnd-kit** 工作流看板（鼠标、触屏、键盘拖拽重排四阶段，顺序本地持久化） |
| 💾 本地持久化 | 设计风格（`uiux_hub_style`）、主题（`uiux-theme`）、已选套件、看板阶段顺序均保存在 `localStorage` |

所有演示均由真实的开源库驱动：`sonner`、`@dnd-kit/*`、`motion`、`recharts`、`lucide-react`。

---

## 🛠 技术栈

- **框架**：React 18 + TypeScript + Vite 5（`base: './'`，可部署到任意子路径）
- **样式**：Tailwind CSS 3.4（`darkMode: 'class'`，6 组 CSS 变量 token：`paper / surface / recessed / ink / muted / line / line-strong / forest / panel / bronze / bronze-ink / ok / on-accent / panel-ink / panel-accent` + `--radius-*` + `--shadow-*` + `--font-display`）
- **图标**：lucide-react
- **图表**：Recharts 2.15（配色随风格 × 主题动态切换）
- **动效**：Motion 12（`motion/react`，含风格切换滑块 `layoutId`）
- **拖拽**：dnd-kit（`core` / `sortable` / `utilities`）
- **轻提示**：Sonner 1.7（样式直接读取运行中的风格 CSS 变量）
- **字体**：社论衬线栈（Georgia / Songti SC / Noto Serif SC / Source Han Serif CN）+ 系统无衬线 + 等宽 UI 字体，**零外部 Google Fonts 请求 / 零外部图片**，Mini-app 离线可用

---

## 📁 目录结构

```
uiux-studio-hub/
├── DESIGN.md                      # 三合一设计系统规范（3 风格 × 2 主题 token / 换肤架构 / 验收）
├── dist/                          # ✅ 构建好的静态站点（可直接部署）
├── public/favicon.svg             # 「17」徽标
├── src/
│   ├── components/
│   │   ├── Header.tsx             # 报头导航 + 2px 阅读进度线 + 风格 / 主题切换 + 套件计数
│   │   ├── StyleSwitcher.tsx      # 3 选项风格切换器（desktop 顶栏 / mobile 菜单行，Motion 滑块）
│   │   ├── Hero.tsx               # 杂志封面：报头、Masked Line Reveal H1、导语、CTA、四栏目录条
│   │   ├── Overview.tsx           # Recharts 宽幅星标分布（随风格换色）+ 累计星标 + 四篇章覆盖
│   │   ├── Directory.tsx          # 非对称 2 列：粘性篇章索引 + 搜索 / 排序 + 宽幅条目流
│   │   ├── ToolCard.tsx           # 宽幅条目（folio / 等宽索引徽章、标题、悬停浮现操作）
│   │   ├── ToolModal.tsx          # 工具档案弹窗（亮点 / 安装命令 / 最小示例）
│   │   ├── StackBuilder.tsx       # 专栏点单清单：MENU 预设 + 勾选 + 动态摘要面板
│   │   ├── Playground.tsx         # ToastLab / MotionLab / KanbanLab
│   │   ├── Footer.tsx             # 动态 Colophon 页脚
│   │   ├── CopyButton.tsx
│   │   ├── ToolIcon.tsx
│   │   └── SectionHeading.tsx
│   ├── data/tools.ts              # 4 个篇章 + 17 件神器的完整数据
│   ├── hooks/                     # useTheme / useStyle / useStack / useActiveSection
│   ├── lib/
│   │   ├── stack.ts               # 预设、安装命令与 AI Prompt 生成
│   │   └── utils.ts               # 数字格式化 / 剪贴板复制
│   ├── types/tool.ts
│   ├── App.tsx                    # 组合 Header / 各分区 / Toaster（CSS 变量样式）
│   ├── main.tsx
│   └── index.css                  # 3 风格 × 2 主题 CSS Token + 专属视觉覆盖
├── index.html                     # 首帧恢复主题 + 风格（data-style）脚本
├── package.json
├── LICENSE                        # MIT（保留原基座版权声明）
├── CREDITS.md                     # 基座与 17 个开源项目的许可致谢
└── README.md
```

---

## 🚀 本地开发与构建

需要 Node.js 18+（本次使用 `/workspace/tooling/node/bin/node` v20.18.1 构建）。

```bash
npm install        # 安装依赖
npm run dev        # 本地开发（默认 http://localhost:5173）
npm run build      # 类型检查 + 生产构建 → dist/
npm run preview    # 预览 dist/
```

### 直接预览 `dist/`

```bash
# 任选其一
python3 -m http.server 4173 --directory dist
npx serve dist
```

### 部署

`dist/` 是纯静态站点，且资源使用相对路径（`./assets/...`）：

- **Vercel / Cloudflare Pages / Netlify**：构建命令 `npm run build`，输出目录 `dist`
- **GitHub Pages**：把 `dist/` 内容推到 `gh-pages` 分支（或由 `.github/workflows/pages.yml` 自动构建上传 `dist` 产物）
- **任意静态服务器 / 对象存储**：直接上传 `dist/` 目录即可

---

## 📦 17 大开源神器清单

星标数于 **2026-12-20** 通过 GitHub REST API 核验（实时变动，与最初清单略有增长）。完整亮点、安装命令与最小示例见站内卡片及 `src/data/tools.ts`。

### 阶段 1 · 审美与设计规范 Skill

| 项目 | 星标 | License | 链接 |
| --- | ---: | --- | --- |
| UI UX Pro Max | 165.9k | MIT | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill |
| Taste Skill | 131.5k | MIT | https://github.com/Leonxlnx/taste-skill |
| Impeccable | 128.7k | Apache-2.0 | https://github.com/pbakaus/impeccable |
| Emil Kowalski Skills | 66.9k | MIT | https://github.com/emilkowalski/skills |

### 阶段 2 · 原型、样式与基础组件

| 项目 | 星标 | License | 链接 |
| --- | ---: | --- | --- |
| Penpot | 63.6k | MPL-2.0 | https://github.com/penpot/penpot |
| shadcn/ui | 131.1k | MIT | https://github.com/shadcn-ui/ui |
| Tailwind CSS | 99.2k | MIT | https://github.com/tailwindlabs/tailwindcss |
| Radix UI | 19.8k | MIT | https://github.com/radix-ui/primitives |
| Lucide | 26.6k | ISC / MIT | https://github.com/lucide-icons/lucide |

### 阶段 3 · 微交互、动效与高频控件

| 项目 | 星标 | License | 链接 |
| --- | ---: | --- | --- |
| Motion | 37.0k | MIT | https://github.com/motiondivision/motion |
| Magic UI | 24.3k | MIT | https://github.com/magicui/magicui |
| Floating UI | 33.0k | MIT | https://github.com/floating-ui/floating-ui |
| Sonner | 13.6k | MIT | https://github.com/emilkowalski/sonner |
| dnd kit | 18.0k | MIT | https://github.com/clauderic/dnd-kit |
| Recharts | 27.9k | MIT | https://github.com/recharts/recharts |

### 阶段 4 · 预览与浏览器验收

| 项目 | 星标 | License | 链接 |
| --- | ---: | --- | --- |
| Storybook | 92.0k | MIT | https://github.com/storybookjs/storybook |
| Playwright | 103.0k | Apache-2.0 | https://github.com/microsoft/playwright |

累计星标 **118.2 万+**。

---

## ✅ 验证记录

使用 Playwright（Chromium Headless）对 `dist/` 静态构建产物进行了自动化验证（`/workspace/scan-work/pw/verify.cjs`），全部通过：

- **115 / 115** 项断言通过（桌面 1440×900 + 移动 390×844，**0** 控制台错误 / 页面异常 / 资源加载失败）：
  - **Mini-app 就绪**：`data-wide` / 无外部 Google Fonts / `safe-area-inset-bottom` / dist 相对路径 / editorial DOM 无紫青残留类名
  - **Style 1 · editorial（默认）**：深浅色 token（`#FAF6EE`·`#1B4332`·`#FFFDF9`；`#12100E`·`#52B788`·`#1B1815`）、2px 古铜金 `#C5A46D` 阅读进度线、衬线字体栈（Georgia / Songti SC / Noto Serif SC）、Masked Line Reveal、四栏目录条、`ISSUE NO. 01 · 2026` 报头、面板色 `#1B4332` / `#1E3A2F`、图表古铜金 + 森林绿、4px 圆角、非渐变标题、对比度
  - **Style 2 · hardware**：深浅 token（`#000000`·`#1D1D1F`·`#FF5A1F`；`#F5F5F7`·`#FFFFFF`·`#FF4D00`）、系统无衬线展示字体、9999px 胶囊按钮 + 顶部镜面高光 + `scale(0.97)` 规则、16px 卡片、`01–17` monospace 胶囊徽章、工程网格背景、信号橙进度线、面板 `#111113` + 白字、图表橙 + 石墨、对比度
  - **Style 3 · aurora**：深浅 token（`#07070D`·`#11111B`·`#7C3AED`；`#F6F7FE`·`#FFFFFF`·`#7C3AED`）、径向极光网格、紫青渐变进度线、渐变标题（`background-clip: text`）、12px 玻璃卡 + `backdrop-blur` + 紫青光晕、深空面板 `#11111B` / `#1E1B4B`、图表青 + 紫、Toast 玻璃化、对比度
  - **切换与持久化**：`editorial → hardware → aurora → editorial` 完整链路；`localStorage uiux_hub_style` 写入与刷新恢复（含首帧 `data-style`）；切换风格不丢主题；浅 / 深色切换不丢风格；移动端菜单切换器 3 选项并全程无横向溢出、不遮挡 Hero 报头
  - **交互与功能回归**：17 张工具卡片、Hero 118.2万、搜索 / 篇章筛选 / 排序 / 空状态、详情弹窗（Esc 关闭）、套件勾选与 4 预设（9 / 12 / 17 / 清空 / 恢复）、Penpot 勾选、剪贴板复制、Sonner 四类 Toast（含 editorial / aurora 动态换肤断言）与加载→成功切换、Motion 筛选与弹簧开关、dnd-kit 鼠标与键盘拖拽及重置、导航滚动定位（top=128）、移动端 390×844 无裁剪 / 无横向溢出 / 弹窗适配 / 组合器输出可见
- 桌面端 1440×900 与移动端 390×844 共 **21 张**分区截图（3 风格 × 深 / 浅封面、概览 / 名录 / 组合器 / 实验室、移动封面）目检通过，见 `/workspace/projects/uiux-studio-hub-screenshots/`。

---

## 📄 License 与致谢

- 本项目：**MIT License**（见 `LICENSE`）
- 基座模板：[dambrubaba/directory-boilerplate](https://github.com/dambrubaba/directory-boilerplate) · MIT · Copyright (c) 2024 Dambrubaba
- 17 个开源工具的许可与版权归各自作者所有，详见 `CREDITS.md`
