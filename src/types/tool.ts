export type StageId = 'design' | 'foundation' | 'motion' | 'verify';

export type ToolIconName =
  | 'palette'
  | 'badge-check'
  | 'feather'
  | 'pen-tool'
  | 'component'
  | 'wind'
  | 'layers'
  | 'shapes'
  | 'wand-2'
  | 'sparkles'
  | 'mouse-pointer-2'
  | 'bell-ring'
  | 'grip-vertical'
  | 'bar-chart-3'
  | 'book-open'
  | 'monitor-check';

export type ToolKind = 'skill' | 'lib' | 'cli' | 'platform';

export interface Tool {
  id: string;
  name: string;
  enName: string;
  stage: StageId;
  /** GitHub star 数，已于 2026-12-20 通过 GitHub API 核验 */
  stars: number;
  license: string;
  github: string;
  website?: string;
  icon: ToolIconName;
  /** 卡片上的一句话定位 */
  tagline: string;
  /** 详情弹窗里的完整说明 */
  summary: string;
  /** 为什么选它 */
  highlights: string[];
  /** 适用场景标签 */
  useCases: string[];
  /** 安装命令（可逐条展示） */
  install: string[];
  /** 最小可用代码片段 */
  snippet: string;
  /** 汇总到 npm install 里的包名 */
  packages: string[];
  /** 汇总到「安装 Skills / 脚手架」代码块里的命令 */
  commands: string[];
  /** 写入 AI Coding Prompt 的专属指令 */
  promptNote: string;
  kind: ToolKind;
}

export interface Stage {
  id: StageId;
  index: number;
  name: string;
  shortName: string;
  english: string;
  description: string;
  colorName: string;
  /** 图表与渐变使用的十六进制颜色 */
  hex: string;
  /** Tailwind 静态类名（必须保持完整字符串，便于 JIT 扫描） */
  text: string;
  bg: string;
  border: string;
  dot: string;
  gradient: string;
  ring: string;
}
