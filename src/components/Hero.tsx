import type { ReactNode } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { STAGES, TOOLS, TOTAL_STARS, getToolsByStage } from '../data/tools';
import type { StageId } from '../types/tool';
import { formatWan } from '../lib/utils';

interface HeroProps {
  onExplore: () => void;
  onBuild: () => void;
  onPickStage: (stage: StageId) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const ROMAN = ['I', 'II', 'III', 'IV'] as const;

/** Hero 目录条使用的篇章名（方案 A 规格） */
const CHAPTER_LABELS: Record<StageId, string> = {
  design: '审美规范',
  foundation: '原型组件',
  motion: '交互动效',
  verify: '浏览器验收',
};

const CELL_BORDERS = [
  'border-b border-r border-line lg:border-b-0',
  'border-b border-line lg:border-b-0 lg:border-r',
  'border-r border-line',
  '',
];

/** Masked Line Reveal：每行文字由 overflow-hidden 遮罩包裹，内层从下方 112% 滑入 */
function RevealLine({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.09em] ${className ?? ''}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '112%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero({ onExplore, onBuild, onPickStage }: HeroProps) {
  const stats = [
    { value: String(TOOLS.length), label: 'Items · 精选开源神器' },
    { value: String(STAGES.length).padStart(2, '0'), label: 'Chapters · 工作篇章' },
    { value: formatWan(TOTAL_STARS).replace(' ', ''), label: 'Stars · GitHub 星标' },
    { value: '100%', label: 'Open · 开源可核验' },
  ];

  return (
    <section id="top" className="relative overflow-hidden pb-6 pt-44 md:pt-32">
      {/* 背景：克制的稿纸横线，向下淡出 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-editorial-rules mask-fade-b absolute inset-0 opacity-80" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-paper to-transparent" />
      </div>

      <div className="container-page">
        <div className="mx-auto max-w-5xl">
          {/* 报头 Masthead：双细线 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="border-y border-ink/80"
          >
            <div className="flex items-center justify-between gap-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted sm:text-[10px] sm:tracking-[0.26em]">
              <span className="text-bronze-ink">Vol. XVII · 17 Tools</span>
              <span className="hidden text-ink sm:inline">AI 全栈 UI/UX 工作室 · 年鉴</span>
              <span>Issue No. 01 · Dec 2026</span>
            </div>
          </motion.div>
          <div aria-hidden="true" className="mt-[2px] h-px w-full bg-ink/35" />

          {/* 期刊题记 */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="mt-6 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze-ink sm:mt-7 sm:text-[10.5px]"
          >
            The Editorial Edition — 2026
          </motion.p>

          {/* 封面大标题：衬线 + Masked Line Reveal */}
          <h1 className="mt-4 text-center font-serif text-[2.35rem] font-normal leading-[1.12] tracking-[-0.015em] text-ink sm:text-[3.5rem] lg:text-[4rem]">
            <RevealLine delay={0.15}>十七件开源神器，</RevealLine>
            <RevealLine delay={0.32}>
              一本 <span className="italic text-forest">AI 前端工具年鉴</span>
            </RevealLine>
          </h1>

          {/* 社论导语 */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: EASE }}
            className="mx-auto mt-5 max-w-2xl text-center text-[15px] leading-[1.9] text-muted sm:text-[16px]"
          >
            从审美规范、原型组件、微交互到浏览器验收——17 件经过核验的开源工具，按四个篇章精心编排。选出你的那一套，一键生成{' '}
            <code className="rounded-chip border border-line bg-recessed px-1.5 py-0.5 font-mono text-[0.82em] font-medium text-ink">
              npm install
            </code>{' '}
            命令，以及可直接粘贴给 Codex / Claude / Cursor 的 AI Coding Prompt。
          </motion.p>

          {/* CTA：深林绿矩形主按钮（→ 右滑 4px）+ 文字次按钮 */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.78, ease: EASE }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <button
              type="button"
              onClick={onExplore}
              className="btn-primary group px-7 py-3.5 text-sm tracking-wide"
            >
              翻阅神器目录
              <ArrowRight className="cta-arrow h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onBuild}
              className="group inline-flex items-center gap-2 px-2 py-2 text-[13px] font-medium text-muted underline decoration-bronze decoration-2 underline-offset-[6px] transition-colors duration-300 hover:text-ink hover:decoration-forest"
            >
              <BookOpen className="h-3.5 w-3.5 text-bronze-ink" />
              打开专栏点单清单
            </button>
          </motion.div>

          {/* 青铜底线 */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            aria-hidden="true"
            className="mx-auto mt-7 h-px w-full max-w-3xl bg-bronze/80"
          />

          {/* 数字题记 17 / 04 / 118.2万 / 100% */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-y-4 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="px-3 text-center">
                <p className="font-serif text-[26px] leading-none tracking-tight text-ink tabular-nums sm:text-[29px]">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[9.5px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Editorial Index Strip：I–IV 四篇章 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0, ease: EASE }}
            className="mt-7 sm:mt-8"
          >
            <div className="flex items-center justify-between border-t-2 border-ink pb-2.5 pt-2.5">
              <p className="eyebrow text-ink">Contents · 本卷目录</p>
              <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:block">
                点击章节 · 直达对应神器
              </p>
            </div>
            <div className="grid grid-cols-2 border-b border-line lg:grid-cols-4">
              {STAGES.map((stage, index) => {
                const tools = getToolsByStage(stage.id);
                const stars = tools.reduce((sum, tool) => sum + tool.stars, 0);
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => onPickStage(stage.id)}
                    className={`group relative flex min-w-0 flex-col items-start gap-1 p-3.5 text-left transition-colors duration-300 ease-editorial hover:bg-surface sm:p-4 ${CELL_BORDERS[index]}`}
                  >
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
                      Chapter 0{stage.index}
                    </span>
                    <span className="font-serif text-[19px] font-medium leading-snug text-ink sm:text-[20px]">
                      <span className="mr-1 italic text-bronze-ink">{ROMAN[index]}.</span>
                      {CHAPTER_LABELS[stage.id]}
                    </span>
                    <span className="font-mono text-[10.5px] text-muted">
                      {tools.length} 件 · {formatWan(stars)} 星标
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-forest opacity-75 transition-all duration-300 group-hover:gap-2 group-hover:opacity-100">
                      翻阅本章 <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-bronze transition-transform duration-300 ease-editorial group-hover:scale-x-100"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
