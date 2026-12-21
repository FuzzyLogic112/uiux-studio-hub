import { TOOLS, TOOL_MAP } from '../data/tools';
import type { Tool } from '../types/tool';

export interface Preset {
  id: string;
  name: string;
  icon: 'rocket' | 'layout-dashboard' | 'eye' | 'sparkles';
  description: string;
  /** 传入 '*' 表示全选 17 件套 */
  toolIds: string[];
}

export const PRESETS: Preset[] = [
  {
    id: 'landing',
    name: '极速落地页',
    icon: 'rocket',
    description: '官网 / 营销页 9 件套：审美 + 组件 + 光效 + 验收',
    toolIds: [
      'ui-ux-pro-max',
      'taste-skill',
      'shadcn-ui',
      'tailwindcss',
      'lucide',
      'motion',
      'magicui',
      'sonner',
      'playwright',
    ],
  },
  {
    id: 'admin',
    name: '后台管理系统',
    icon: 'layout-dashboard',
    description: '中后台 12 件套：稳定、清晰、可扩展',
    toolIds: [
      'ui-ux-pro-max',
      'impeccable',
      'shadcn-ui',
      'tailwindcss',
      'radix-ui',
      'lucide',
      'floating-ui',
      'sonner',
      'dnd-kit',
      'recharts',
      'storybook',
      'playwright',
    ],
  },
  {
    id: 'review',
    name: 'AI 审美评审',
    icon: 'eye',
    description: '只装 Skills + 验收：给现有页面做审美评审与精修',
    toolIds: ['ui-ux-pro-max', 'taste-skill', 'impeccable', 'emil-skills', 'playwright'],
  },
  {
    id: 'full',
    name: '全套满配',
    icon: 'sparkles',
    description: '17 件套全选，从设计规范到浏览器验收一步到位',
    toolIds: ['*'],
  },
];

export function resolvePresetIds(preset: Preset): string[] {
  if (preset.toolIds.includes('*')) {
    return TOOLS.map((tool) => tool.id);
  }
  return preset.toolIds.filter((id) => Boolean(TOOL_MAP[id]));
}

/** 按 17 件套的固定顺序排列所选工具 */
export function orderTools(ids: string[]): Tool[] {
  const set = new Set(ids);
  return TOOLS.filter((tool) => set.has(tool.id));
}

export interface InstallBundle {
  packages: string[];
  commands: string[];
  npmInstall: string;
  fullScript: string;
}

/** 根据所选工具，实时生成安装命令 */
export function buildInstallBundle(ids: string[]): InstallBundle {
  const tools = orderTools(ids);
  const packageSet = new Set<string>();
  const commands: string[] = [];

  for (const tool of tools) {
    tool.packages.forEach((pkg) => packageSet.add(pkg));
    tool.commands.forEach((cmd) => commands.push(cmd));
  }

  const packages = Array.from(packageSet);
  const npmInstall = packages.length > 0 ? `npm install ${packages.join(' ')}` : '';

  const sections: string[] = [];
  if (commands.length > 0) {
    sections.push(['# ① Skills / 脚手架 / 设计平台', ...commands].join('\n'));
  }
  if (npmInstall) {
    sections.push(['# ② 项目依赖', npmInstall].join('\n'));
  }

  const fullScript = sections.join('\n\n');

  return { packages, commands, npmInstall, fullScript };
}

/** 生成可直接粘贴给 Codex / Claude / Cursor 的 AI Coding Prompt */
export function buildPrompt(ids: string[]): string {
  const tools = orderTools(ids);
  const skills = tools.filter((tool) => tool.kind === 'skill');
  const libs = tools.filter((tool) => tool.kind === 'lib');
  const clis = tools.filter((tool) => tool.kind === 'cli');
  const platforms = tools.filter((tool) => tool.kind === 'platform');

  const lines: string[] = [];

  lines.push('你是一位资深全栈 UI/UX 设计工程师。请使用下面这套精选开源工具链，高质量完成我的前端项目。');
  lines.push('');
  lines.push('【项目目标】');
  lines.push(
    '<在这里描述你的产品与页面需求，例如：为精品咖啡品牌搭建官网落地页，包含首屏 Hero、产品展示、门店预约三个区块。>',
  );
  lines.push('');
  lines.push('【第一原则 · 先复用再动手】');
  lines.push(
    '在开发或搭建任何东西之前，先检索并确认是否已有类似的开源项目、现成模板、工具库或成熟方案；优先基于现有方案进行改造、组合或二次开发，不要从零开始造轮子。请先列出你计划复用的方案与理由，再开始动手。',
  );

  if (skills.length > 0) {
    lines.push('');
    lines.push('【一、审美与质量 Skills（必须遵守）】');
    skills.forEach((tool, index) => {
      lines.push(`${index + 1}. ${tool.name} —— ${tool.promptNote}`);
    });
  }

  if (libs.length > 0) {
    lines.push('');
    lines.push('【二、技术栈与组件库】');
    libs.forEach((tool) => {
      lines.push(`- ${tool.name}：${tool.promptNote}`);
    });
  }

  if (clis.length > 0) {
    lines.push('');
    lines.push('【三、预览与验收工具】');
    clis.forEach((tool) => {
      lines.push(`- ${tool.name}：${tool.promptNote}`);
    });
  }

  if (platforms.length > 0) {
    lines.push('');
    lines.push('【设计平台】');
    platforms.forEach((tool) => {
      lines.push(`- ${tool.name}：${tool.promptNote}`);
    });
  }

  const hasPlaywright = tools.some((tool) => tool.id === 'playwright');

  lines.push('');
  lines.push('【执行流程】');
  lines.push('1. 审美与设计规范：先确定视觉方向、配色 / 字体 / 间距规范，并说明依据。');
  lines.push('2. 原型与组件搭建：列出页面结构与组件树，再用所选基础组件库逐步实现。');
  lines.push('3. 微交互与动效：为按钮、弹层、列表状态添加克制但明确的反馈。');
  lines.push(
    hasPlaywright
      ? '4. 预览与浏览器验收：启动本地服务，用 Playwright 打开真实浏览器分别截图验收桌面端与移动端，修复所有溢出、错位与控制台报错。'
      : '4. 预览与浏览器验收：启动本地服务，在真实浏览器中检查桌面端与移动端，修复所有溢出、错位与控制台报错。',
  );
  lines.push('');
  lines.push('【交付要求】');
  lines.push('- 移动端优先的响应式布局，同时保证桌面端精致耐看；');
  lines.push('- 支持深色 / 浅色主题切换，键盘可访问，尊重 prefers-reduced-motion；');
  lines.push('- 组件拆分清晰，代码可直接运行，关键处附中文注释；');
  lines.push(
    '- 完成后逐条自检并汇报：复用了哪些开源方案、用到了哪些工具、发现并修复了哪些问题。',
  );
  lines.push('');
  lines.push(`—— 由「AI 全栈 UI/UX 工作室」生成 · 已选 ${tools.length} / ${TOOLS.length} 件套`);

  return lines.join('\n');
}
