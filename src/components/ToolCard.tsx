import { Check, Github, Plus, Star } from 'lucide-react';
import { STAGE_MAP, TOOLS } from '../data/tools';
import type { Tool } from '../types/tool';
import { cn, formatFullNumber, formatStars } from '../lib/utils';
import { ToolIcon } from './ToolIcon';
import { CopyButton } from './CopyButton';

const ROMAN: Record<Tool['stage'], string> = {
  design: 'I',
  foundation: 'II',
  motion: 'III',
  verify: 'IV',
};

const CHAPTER_LABELS: Record<Tool['stage'], string> = {
  design: '审美规范',
  foundation: '原型组件',
  motion: '交互动效',
  verify: '浏览器验收',
};

interface ToolCardProps {
  tool: Tool;
  selected: boolean;
  onToggle: (id: string) => void;
  onOpen: (tool: Tool) => void;
}

/** 宽幅社论条目：左侧 folio 编号栏 + 衬线标题 + 摘要 + 星标 + 悬停显现的快捷操作 */
export function ToolCard({ tool, selected, onToggle, onOpen }: ToolCardProps) {
  const stage = STAGE_MAP[tool.stage];
  const docIndex = String(TOOLS.findIndex((item) => item.id === tool.id) + 1).padStart(2, '0');

  return (
    <article
      className={cn(
        'group relative min-w-0 overflow-hidden rounded-card border bg-surface shadow-card transition-all duration-300 ease-editorial hover:border-line-strong hover:shadow-elev',
        selected ? 'border-forest/70' : 'border-line',
      )}
    >
      {/* 顶部细线：选中时为深林绿常驻，悬停时由青铜展开 */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-0 h-[2px] origin-left transition-transform duration-500 ease-editorial',
          selected ? 'scale-x-100 bg-forest' : 'scale-x-0 bg-bronze group-hover:scale-x-100',
        )}
      />

      <div className="flex min-w-0">
        {/* 左侧 folio 编号栏（桌面端） */}
        <div className="hidden w-[76px] shrink-0 flex-col items-start border-r border-line/80 bg-recessed/40 px-4 py-5 sm:flex">
          <span className="folio-index font-serif text-[30px] italic leading-none text-bronze-ink tabular-nums">
            {docIndex}
          </span>
          <span className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
            Doc No.
          </span>
          <span className="mt-auto pt-4 font-serif text-[20px] italic leading-none text-forest">
            {ROMAN[tool.stage]}
          </span>
          <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
            Ch. {stage.index}
          </span>
        </div>

        <div className="min-w-0 flex-1 p-4 sm:py-5 sm:pl-5 sm:pr-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-chip border border-line bg-recessed text-forest">
                <ToolIcon name={tool.icon} className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0 font-mono text-[9px] uppercase tracking-[0.16em] text-bronze-ink sm:text-[9.5px]">
                <span className="sm:hidden">Ch. {ROMAN[tool.stage]} · </span>
                Chapter {ROMAN[tool.stage]}
                <span className="mx-1.5 text-line-strong">/</span>
                <span className="text-muted">{CHAPTER_LABELS[tool.stage]}</span>
                <span className="mx-1.5 text-line-strong">·</span>
                <span className="normal-case tracking-[0.06em] text-muted">{tool.license}</span>
              </div>
            </div>
            <span
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[13px] font-bold tabular-nums text-ink"
              title={`${formatFullNumber(tool.stars)} GitHub stars`}
            >
              <Star className="h-3.5 w-3.5 fill-bronze text-bronze" />
              {formatStars(tool.stars)}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3 className="font-serif text-[22px] font-bold leading-tight tracking-[-0.01em] text-ink sm:text-[25px]">
              {tool.name}
            </h3>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
              {tool.enName === tool.name ? tool.useCases[0] : tool.enName}
            </span>
          </div>

          <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.8] text-muted">{tool.tagline}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {tool.useCases.slice(0, 3).map((tag) => (
              <span key={tag} className="font-mono text-[10.5px] text-bronze-ink">
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-3.5 flex min-w-0 items-center gap-2 rounded-chip border border-line bg-recessed/80 py-1.5 pl-3 pr-1.5">
            <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-ink">
              <span className="mr-1.5 select-none text-bronze-ink">$</span>
              {tool.install[0]}
            </code>
            <CopyButton
              text={tool.install.join('\n')}
              label={`${tool.name} 安装命令`}
              toastMessage={`已复制 ${tool.name} 安装命令`}
              toastDescription="粘贴到终端即可开始使用"
              className="h-7 w-7 shrink-0"
            />
          </div>

          {/* 页脚细线：常驻 folio 信息 + 悬停 / 键盘聚焦时显现的快捷操作（触屏端始终可见） */}
          <div className="mt-3.5 flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-line/70 pt-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              No. {docIndex} · {tool.license} · ★ {formatFullNumber(tool.stars)}
            </span>
            <div
              className={cn(
                'flex flex-wrap items-center gap-2 transition-all duration-300 ease-editorial focus-within:translate-y-0 focus-within:opacity-100',
                selected
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-0 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100',
              )}
            >
              <button
                type="button"
                onClick={() => onOpen(tool)}
                className="key-sm px-3 py-1.5 text-[11.5px]"
              >
                查看详情
              </button>
              <button
                type="button"
                onClick={() => onToggle(tool.id)}
                aria-pressed={selected}
                className={cn(
                  'inline-flex items-center justify-center gap-1.5 rounded-btn border px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-300 ease-editorial active:translate-y-px',
                  selected
                    ? 'border-forest bg-forest text-on-accent'
                    : 'border-line bg-transparent text-ink hover:border-forest hover:text-forest',
                )}
              >
                {selected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                {selected ? '已加入套件' : '加入套件'}
              </button>
              <a
                href={tool.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`在 GitHub 打开 ${tool.name}`}
                title="在 GitHub 打开"
                className="icon-btn h-8 w-8"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
