import { useEffect } from 'react';
import { Check, ExternalLink, Github, Plus, Star, X } from 'lucide-react';
import { TOOLS } from '../data/tools';
import type { Tool } from '../types/tool';
import { cn, formatFullNumber } from '../lib/utils';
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

interface ToolModalProps {
  tool: Tool;
  selected: boolean;
  onToggle: (id: string) => void;
  onClose: () => void;
}

export function ToolModal({ tool, selected, onToggle, onClose }: ToolModalProps) {
  const docIndex = String(TOOLS.findIndex((item) => item.id === tool.id) + 1).padStart(2, '0');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-modal-title"
    >
      <button
        type="button"
        aria-label="关闭详情"
        tabIndex={-1}
        onClick={onClose}
        className="animate-fade-in absolute inset-0 cursor-default bg-[#161412]/55 backdrop-blur-[2px] dark:bg-black/75"
      />

      <div className="animate-modal-in relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[6px] border border-line bg-surface shadow-elev-lg sm:rounded-[4px]">
        {/* 顶部 2px 古铜金线 */}
        <div aria-hidden="true" className="h-[2px] w-full shrink-0 bg-bronze" />

        {/* 档案顶栏 */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line bg-recessed/50 px-5 py-2.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted sm:px-7 sm:text-[9.5px]">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
            Tool Dossier // Ch. {ROMAN[tool.stage]} · {CHAPTER_LABELS[tool.stage]}
          </span>
          <span className="tabular-nums">
            No. {docIndex} / {TOOLS.length}
          </span>
        </div>

        <div className="thin-scrollbar overflow-y-auto p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3.5">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-[4px] border border-line bg-recessed text-forest shadow-card">
                <ToolIcon name={tool.icon} className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id="tool-modal-title"
                    className="font-serif text-[24px] font-bold leading-tight tracking-[-0.01em] text-ink sm:text-[30px]"
                  >
                    {tool.name}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-forest/30 bg-forest/[0.07] px-2 py-0.5 font-mono text-[10px] font-semibold text-forest">
                    <span className="font-serif italic">Ch. {ROMAN[tool.stage]}</span>
                    {CHAPTER_LABELS[tool.stage]}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-muted sm:text-[10.5px]">
                  <span className="inline-flex items-center gap-1 font-semibold text-ink tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-bronze text-bronze" />
                    {formatFullNumber(tool.stars)} stars
                  </span>
                  <span>LICENSE · {tool.license}</span>
                  <a
                    href={tool.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-forest underline decoration-bronze underline-offset-2 transition-opacity hover:opacity-75"
                  >
                    <Github className="h-3.5 w-3.5" />
                    {tool.github.replace('https://github.com/', '')}
                  </a>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭"
              autoFocus
              className="icon-btn -mr-1 -mt-1 shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-5 text-[14px] leading-[1.9] text-muted">{tool.summary}</p>

          <div className="mt-5 rounded-[3px] border border-line border-l-2 border-l-forest bg-recessed/60 p-4">
            <h3 className="spec-label text-bronze-ink">Why This One // 为什么选它</h3>
            <ul className="mt-3 space-y-2.5">
              {tool.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink/90"
                >
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[3px] bg-forest text-paper">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {tool.useCases.map((tag) => (
              <span key={tag} className="font-mono text-[10.5px] text-bronze-ink">
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="spec-label text-ink">Install // 安装命令</h3>
              <CopyButton
                text={tool.install.join('\n')}
                label={`${tool.name} 安装命令`}
                toastMessage={`已复制 ${tool.name} 安装命令`}
                toastDescription="粘贴到终端即可开始使用"
                variant="pill"
              />
            </div>
            <pre className="code-surface thin-scrollbar overflow-x-auto p-4 text-xs leading-relaxed">
              <code>{tool.install.join('\n')}</code>
            </pre>
          </div>

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="spec-label text-ink">Snippet // 最小示例</h3>
              <CopyButton
                text={tool.snippet}
                label={`${tool.name} 示例代码`}
                toastMessage={`已复制 ${tool.name} 示例代码`}
                variant="pill"
              />
            </div>
            <pre className="code-surface thin-scrollbar overflow-x-auto p-4 text-xs leading-relaxed">
              <code>{tool.snippet}</code>
            </pre>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5 border-t border-line bg-recessed/40 px-5 py-4 sm:px-7">
          <a
            href={tool.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost flex-1"
          >
            <Github className="h-4 w-4" />
            GitHub 仓库
            <ExternalLink className="h-3.5 w-3.5 opacity-60" />
          </a>
          <button
            type="button"
            onClick={() => onToggle(tool.id)}
            className={cn('flex-1', selected ? 'btn-ghost' : 'btn-primary')}
          >
            {selected ? (
              <>
                <Check className="h-4 w-4" />
                已在套件中（点击移除）
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                加入我的套件
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
