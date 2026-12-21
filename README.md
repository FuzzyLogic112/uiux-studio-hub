# AI 全栈 UI/UX 工作室 · 17 大开源神器导航与组合生成器

> 一本可交互的 **AI 前端工具年鉴**：按「审美规范 → 原型组件 → 交互动效 → 浏览器验收」四个篇章筛选 17 件开源神器，一键组合成你的 AI 前端套件，并实时生成安装命令与可直接粘贴给 Codex / Claude / Cursor 的 AI Coding Prompt。

本项目基于开源模板 **[dambrubaba/directory-boilerplate](https://github.com/dambrubaba/directory-boilerplate)**（MIT License）二次开发，遵循「先复用，不从零造轮子」原则：沿用了它的 React 18 + Vite 5 + TypeScript + Tailwind CSS + lucide-react 脚手架、深浅色主题切换、搜索 / 分类筛选结构与目录组件思路，并在此基础上重做了视觉与全部交互功能。

> 🏛️ 当前视觉方案：**方案 A · 暖羊皮纸社论编辑风（Editorial Luxury）**，完整设计规范见 [`DESIGN.md`](./DESIGN.md)。

---

## ✨ 功能一览

| 模块 | 说明 |
| --- | --- |
| 🏛️ 编辑社论视觉 | **暖羊皮纸 × 夜间书房**：衬线大标题 + 等宽刊号、`ISSUE NO. 01 · 2026` 报头、2px 古铜金滚动阅读进度线、Masked Line Reveal 封面标题、四栏社论目录条、金融版式宽幅图表、深浅模式切换（跟随系统偏好并持久化）、响应式桌面 / 移动端布局 |
| 📊 全景概览 | Recharts 星标分布宽幅图表（17 件神器按 GitHub Stars 降序、TOP 4 古铜金 / 其余深林绿、悬浮 Tooltip）+ 累计星标占比条 + 四篇章覆盖卡片（点击直接筛选导航） |
| 🔍 神器名录 | 桌面端非对称 2 列版式：左侧粘性 **篇章索引**（I–IV）+ 即时搜索（按 `/` 聚焦、`Esc` 清空）+ 排序；右侧宽幅社论条目（folio 编号、衬线标题、摘要、星标、悬停显现的快捷加入 / 详情操作）、详情弹窗（亮点、适用场景、安装命令、最小示例） |
| 🧾 专栏点单清单 | 17 件工具自由勾选（4px 方框）+ 4 个 MENU 预设（极速落地页 / 后台管理系统 / AI 审美评审 / 全套满配）；深林绿点单摘要面板 + 实时生成 `npm install` 与 `npx` 安装命令、AI Coding Prompt（内置 jart 的「先复用再动手」全局规则）；所有代码块支持一键复制 + Sonner Toast 反馈 |
| 🕹 微交互实验室 | ① 真实 **Sonner** Toast 演示（成功 / 信息 / 加载→成功 / 错误）② 真实 **Motion** 弹簧物理卡片（悬停 + 筛选重排，弹簧开关切换线性对比）③ 真实 **dnd-kit** 工作流看板（鼠标、触屏、键盘拖拽重排四阶段，顺序本地持久化） |
| 💾 本地持久化 | 主题、已选套件、看板阶段顺序均保存在 `localStorage` |

所有演示均由真实的开源库驱动：`sonner`、`@dnd-kit/*`、`motion`、`recharts`、`lucide-react`。

---

## 🎨 视觉设计语言：暖羊皮纸社论编辑风（Editorial Luxury · 方案 A）

零 AI 紫青极光、零 Signal Orange、零 Apple 灰白、零霓虹发光；只在暖羊皮纸上用**深林绿 + 古铜金**做社论式排版。完整 token 与规范见 [`DESIGN.md`](./DESIGN.md)。

- **浅色 · Warm Parchment（暖羊皮纸）**：页面 `#FAF6EE`、folio 表面 `#FFFDF9`、凹槽 `#F2ECE0`、主油墨 `#161412`、次级油墨 `#5E584F`、发丝描边 `#DDD4C4`、主强调 **深林绿 `#1B4332`**（悬停 `#143326`）、次强调 **古铜金 `#C5A46D`**（章节标记 / 分隔线 / 阅读进度线）。
- **深色 · Evening Study（夜间书房）**：页面 `#12100E`、表面 `#1B1815`、凹槽 `#24201C`、主油墨 `#F2ECE1`、次级油墨 `#A39A8C`、描边 `#332D26`、主强调 **鼠尾草森林绿 `#52B788` / `#2D6A4F`**、古铜金 `#C5A46D`。
- **Typography**：Hero H1、分区标题与引用式大字使用社论衬线栈 `Georgia, "Songti SC", "Noto Serif SC", "Source Han Serif CN", serif`（**零外部 Google Fonts `<link>`**）；正文使用系统无衬线；刊号、星标等数字使用等宽 `tabular-nums`。
- **Layout & Navigation**：社论报头式导航（衬线「17」字母徽标 + `ISSUE NO. 01 · 2026` + 文字链接 + 主题切换 + 矩形深林绿 CTA）、视口顶部 2px 古铜金阅读进度线、杂志封面式 Hero（Masked Line Reveal + 导语 + CTA + 4 栏社论目录条）、非对称 2 列名录（粘性篇章索引 + 宽幅单列条目）、专栏点单清单（4px 方框 + 深林绿摘要面板）、暖羊皮纸 folio 实验室容器、深林绿 Colophon 页脚。
- **Mini-app 就绪**：`<html lang="zh-CN" data-wide>`、`<title>AI UI/UX 工作室 · 17大开源神器</title>`、无外部 Google Fonts 请求、`body { padding-bottom: env(safe-area-inset-bottom); }`。

---

## 🛠 技术栈

- **框架**：React 18 + TypeScript + Vite 5（`base: './'`，可部署到任意子路径）
- **样式**：Tailwind CSS 3.4（`darkMode: 'class'`，CSS 变量驱动的浅 / 深色 token：`paper / surface / recessed / ink / muted / line / forest / panel / bronze / bronze-ink / ok`）
- **图标**：lucide-react
- **图表**：Recharts 2.15
- **动效**：Motion 12（`motion/react`）
- **拖拽**：dnd-kit（`core` / `sortable` / `utilities`）
- **轻提示**：Sonner 1.7
- **字体**：社论衬线栈（Georgia / Songti SC / Noto Serif SC / Source Han Serif CN）+ 系统无衬线 + 等宽 UI 字体，**零外部字体请求**，Mini-app 离线可用

---

## 📁 目录结构

```
uiux-studio-hub/
├── DESIGN.md                 # 方案 A · Editorial Luxury 设计规范（token / 字体 / 版式 / 交互）
├── dist/                     # ✅ 构建好的静态站点（可直接部署）
├── public/favicon.svg        # 深林绿 + 古铜金「17」衬线徽标
├── src/
│   ├── components/
│   │   ├── Header.tsx        # 社论报头导航 + 2px 古铜金阅读进度线 + 套件计数
│   │   ├── Hero.tsx          # 杂志封面：报头、Masked Line Reveal H1、导语、CTA、四栏目录条
│   │   ├── Overview.tsx      # Recharts 宽幅星标分布 + 累计星标 + 四篇章覆盖
│   │   ├── Directory.tsx     # 非对称 2 列：粘性篇章索引 + 搜索 / 排序 + 宽幅条目流
│   │   ├── ToolCard.tsx      # 宽幅社论条目（folio 编号、衬线标题、悬停浮现操作）
│   │   ├── ToolModal.tsx     # 工具档案弹窗（亮点 / 安装命令 / 最小示例）
│   │   ├── StackBuilder.tsx  # 专栏点单清单：MENU 预设 + 4px 勾选 + 深林绿摘要面板
│   │   ├── Playground.tsx    # ToastLab / MotionLab / KanbanLab
│   │   ├── Footer.tsx        # 深林绿 Colophon 页脚
│   │   ├── CopyButton.tsx
│   │   ├── ToolIcon.tsx
│   │   └── SectionHeading.tsx
│   ├── data/tools.ts         # 4 个篇章 + 17 件神器的完整数据
│   ├── hooks/                # useTheme / useStack / useActiveSection
│   ├── lib/
│   │   ├── stack.ts          # 预设、安装命令与 AI Prompt 生成
│   │   └── utils.ts          # 数字格式化 / 剪贴板复制
│   ├── types/tool.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── LICENSE                   # MIT（保留原基座版权声明）
├── CREDITS.md                # 基座与 17 个开源项目的许可致谢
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
- **GitHub Pages**：把 `dist/` 内容推到 `gh-pages` 分支（或在 Actions 中上传 `dist` 产物）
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

使用 Playwright（Chromium Headless）对 `dist/` 静态构建产物进行了自动化验证，全部通过：

- **67 / 67** 项断言通过：
  - Mini-app 就绪（`data-wide` / 无外部 Google Fonts / `safe-area-inset-bottom` / 无紫青极光残留类名）
  - **Editorial Luxury 设计断言**：深浅色主题 token（浅色 `#FAF6EE` 底 / `#1B4332` 主按钮 / `#FFFDF9` folio 卡；深色 `#12100E` 底 / `#52B788` 主按钮 / `#1B1815` 表面）、顶部 2px 古铜金 `#C5A46D` 阅读进度线、Hero H1 与分区 H2 衬线字体栈（Georgia / Songti SC / Noto Serif SC）、Hero Masked Line Reveal 遮罩行、四栏社论目录条（I. 审美规范 / II. 原型组件 / III. 交互动效 / IV. 浏览器验收）、Navbar `ISSUE NO. 01 · 2026` 报头、无旧 Signal Orange 残留、神器目录非对称 2 列（桌面端粘性篇章索引 + 宽幅单列条目）、套件组合器深林绿点单摘要面板（浅色 `#1B4332` / 深色 `#1E3A2F`）
  - 交互与功能：主题切换与持久化、17 张工具卡片、Hero 118.2万、搜索 / 篇章筛选 / 排序 / 空状态、详情弹窗（含 Esc 关闭）、套件勾选与 4 个预设（9 / 12 / 17 / 清空 / 恢复）、Penpot 勾选、剪贴板复制、Sonner 四类 Toast 与加载→成功切换、Motion 筛选与弹簧开关、dnd-kit 鼠标与键盘拖拽及重置、导航滚动定位（top=128，不被固定头部遮挡）、移动端（390×844）无裁剪 / 无横向溢出 / 弹窗适配 / 组合器输出可见
- 全流程 **0** 控制台错误、**0** 页面异常、**0** 资源加载失败
- 桌面端（1440×900，浅色 / 深色）与移动端（390×844）共 18 张分区截图目检通过

---

## 📄 License 与致谢

- 本项目：**MIT License**（见 `LICENSE`）
- 基座模板：[dambrubaba/directory-boilerplate](https://github.com/dambrubaba/directory-boilerplate) · MIT · Copyright (c) 2024 Dambrubaba
- 17 个开源工具的许可与版权归各自作者所有，详见 `CREDITS.md`
