import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, SearchX, X } from 'lucide-react';
import { STAGES, STAGE_MAP, TOOLS, getToolsByStage } from '../data/tools';
import type { StageId, Tool } from '../types/tool';
import { cn } from '../lib/utils';
import { SectionHeading } from './SectionHeading';
import { ToolCard } from './ToolCard';
import { ToolModal } from './ToolModal';

type SortKey = 'recommended' | 'stars' | 'name';

const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: 'recommended', label: '推荐顺序' },
  { value: 'stars', label: '星标从高到低' },
  { value: 'name', label: '名称排序' },
];

const ROMAN = ['I', 'II', 'III', 'IV'] as const;

const CHAPTER_LABELS: Record<StageId, string> = {
  design: '审美规范',
  foundation: '原型组件',
  motion: '交互动效',
  verify: '浏览器验收',
};

const CHAPTER_SUBS: Record<StageId, string> = {
  design: 'Design Taste & Rules',
  foundation: 'Prototype & Foundation',
  motion: '微交互 · Motion & Interactions',
  verify: 'Preview & Verification',
};

interface DirectoryProps {
  stageFilter: StageId | 'all';
  onStageFilterChange: (stage: StageId | 'all') => void;
  selected: string[];
  onToggle: (id: string) => void;
}

export function Directory({
  stageFilter,
  onStageFilterChange,
  selected,
  onToggle,
}: DirectoryProps) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('recommended');
  const [detailTool, setDetailTool] = useState<Tool | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // 按 “/” 快速聚焦搜索框
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (event.key === '/' && !isTyping && !detailTool) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailTool]);

  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    const list = TOOLS.filter((tool) => {
      if (stageFilter !== 'all' && tool.stage !== stageFilter) return false;
      if (!normalized) return true;
      const stage = STAGE_MAP[tool.stage];
      const haystack = [
        tool.name,
        tool.enName,
        tool.tagline,
        tool.summary,
        tool.license,
        stage.name,
        stage.shortName,
        ...tool.useCases,
        ...tool.highlights,
        ...tool.install,
        tool.promptNote,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });

    if (sort === 'stars') return [...list].sort((a, b) => b.stars - a.stars);
    if (sort === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    return list;
  }, [stageFilter, normalized, sort]);

  const stageLabel = stageFilter === 'all' ? '全部阶段' : CHAPTER_LABELS[stageFilter];
  const hasFilters = stageFilter !== 'all' || normalized.length > 0;

  const clearFilters = () => {
    setQuery('');
    onStageFilterChange('all');
  };

  return (
    <section id="directory" className="relative scroll-mt-44 border-t border-line py-16 sm:py-24 md:scroll-mt-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="02 · 神器导航"
          title="神器名录：按四个篇章挑选"
          description="点开任意条目查看完整说明、安装命令与最小示例；觉得合适就一键加入套件。左侧篇章索引在桌面端随滚动常驻。"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[288px_minmax(0,1fr)] lg:gap-10 xl:gap-14">
          {/* 左：粘性篇章索引 + 搜索 + 排序 */}
          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div className="border-t-2 border-ink pt-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-[20px] font-bold tracking-tight text-ink">
                  篇章索引
                </h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-bronze-ink">
                  Contents
                </span>
              </div>

              <nav aria-label="篇章筛选" className="mt-4 space-y-1">
                <button
                  type="button"
                  onClick={() => onStageFilterChange('all')}
                  aria-pressed={stageFilter === 'all'}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-chip border px-3 py-2.5 text-left transition-all duration-300 ease-editorial',
                    stageFilter === 'all'
                      ? 'border-forest bg-forest/[0.06]'
                      : 'border-transparent hover:border-line hover:bg-surface',
                  )}
                >
                  <span className="w-7 shrink-0 font-serif text-[15px] italic leading-none text-bronze-ink">
                    All
                  </span>
                  <span className="flex-1 text-[13.5px] font-semibold text-ink">全部</span>
                  <span className="font-mono text-[10.5px] text-muted tabular-nums">
                    {TOOLS.length}
                  </span>
                </button>

                {STAGES.map((stage, index) => {
                  const active = stageFilter === stage.id;
                  const count = getToolsByStage(stage.id).length;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => onStageFilterChange(stage.id)}
                      aria-pressed={active}
                      className={cn(
                        'group flex w-full items-center gap-2.5 rounded-chip border px-3 py-2.5 text-left transition-all duration-300 ease-editorial',
                        active
                          ? 'border-forest bg-forest/[0.06]'
                          : 'border-transparent hover:border-line hover:bg-surface',
                      )}
                    >
                      <span
                        className={cn(
                          'w-7 shrink-0 font-serif text-[15px] italic leading-none',
                          active ? 'text-forest' : 'text-bronze-ink',
                        )}
                      >
                        {ROMAN[index]}.
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13.5px] font-semibold leading-tight text-ink">
                          {CHAPTER_LABELS[stage.id]}
                        </span>
                        <span className="mt-0.5 block truncate font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                          {CHAPTER_SUBS[stage.id]}
                        </span>
                      </span>
                      <span className="font-mono text-[10.5px] text-muted tabular-nums">
                        0{count}
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-6 border-t border-line pt-5">
                <label className="spec-label block" htmlFor="dir-search">
                  Search · 检索
                </label>
                <div className="relative mt-2">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    id="dir-search"
                    ref={searchRef}
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') setQuery('');
                    }}
                    placeholder="搜索神器、场景或用法…"
                    aria-label="搜索开源神器"
                    className="h-10 w-full rounded-chip border border-line bg-surface pl-9 pr-10 text-[13px] text-ink placeholder:text-muted/70 transition-colors duration-300 ease-editorial focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
                  />
                  <span className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center">
                    {query ? (
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        aria-label="清空搜索"
                        className="grid h-6 w-6 place-items-center rounded-chip text-muted transition-colors hover:bg-recessed hover:text-ink"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <kbd className="hidden rounded-chip border border-line bg-recessed px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline-block">
                        /
                      </kbd>
                    )}
                  </span>
                </div>

                <label className="spec-label mt-4 block" htmlFor="dir-sort">
                  Sort · 排序
                </label>
                <div className="relative mt-2">
                  <select
                    id="dir-sort"
                    value={sort}
                    onChange={(event) => setSort(event.target.value as SortKey)}
                    aria-label="排序方式"
                    className="h-10 w-full appearance-none rounded-chip border border-line bg-surface pl-3 pr-8 text-[12.5px] font-medium text-ink transition-colors duration-300 ease-editorial focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] leading-relaxed text-muted">
                  <span>
                    {stageLabel}
                    {normalized ? ` · 「${query.trim()}」` : ''} · 共{' '}
                    <span className="font-bold text-ink tabular-nums">{filtered.length}</span> 件
                  </span>
                  {hasFilters ? (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex items-center gap-1 font-semibold text-forest underline decoration-bronze underline-offset-2 transition-opacity hover:opacity-75"
                    >
                      <X className="h-3 w-3" />
                      清除筛选
                    </button>
                  ) : null}
                </div>
                <p className="mt-4 hidden font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted/80 lg:block">
                  按 / 聚焦搜索 · Esc 清空
                </p>
              </div>
            </div>
          </aside>

          {/* 右：宽幅社论条目流 */}
          <div className="min-w-0">
            {filtered.length > 0 ? (
              <div className="space-y-3.5">
                {filtered.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    selected={selected.includes(tool.id)}
                    onToggle={onToggle}
                    onOpen={setDetailTool}
                  />
                ))}
              </div>
            ) : (
              <div className="card-surface flex flex-col items-center justify-center px-6 py-20 text-center">
                <div className="grid h-12 w-12 place-items-center rounded-card border border-line bg-recessed text-bronze-ink">
                  <SearchX className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-ink">没有找到匹配的神器</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                  换个关键词试试，例如「配色」「拖拽」「图表」，或清除筛选查看全部 17 件神器。
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn-ghost mt-5 px-4 py-2 text-xs"
                >
                  清除筛选
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {detailTool ? (
        <ToolModal
          tool={detailTool}
          selected={selected.includes(detailTool.id)}
          onToggle={onToggle}
          onClose={() => setDetailTool(null)}
        />
      ) : null}
    </section>
  );
}
