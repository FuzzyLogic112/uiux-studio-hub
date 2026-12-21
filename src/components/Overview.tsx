import { useMemo } from 'react';
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowUpRight, Star, TrendingUp } from 'lucide-react';
import {
  STAGES,
  STAGE_MAP,
  STARS_VERIFIED_AT,
  TOOLS,
  TOTAL_STARS,
  getToolsByStage,
} from '../data/tools';
import { cn, formatFullNumber, formatWan } from '../lib/utils';
import { SectionHeading } from './SectionHeading';
import type { StageId } from '../types/tool';
import type { StyleId } from '../hooks/useStyle';

/** 图表配色随当前风格 × 深浅主题切换（与 CSS Token 保持一致） */
interface ChartPalette {
  top4: string;
  rest: string;
  muted: string;
  track: string;
  cursor: string;
  segments: string[];
  legendTop: string;
  legendRest: string;
}

function getChartPalette(styleId: StyleId, isDark: boolean): ChartPalette {
  if (styleId === 'hardware') {
    return {
      top4: isDark ? '#FF5A1F' : '#FF4D00',
      rest: isDark ? '#A1A1A6' : '#1D1D1F',
      muted: isDark ? '#A1A1A6' : '#6E6E73',
      track: isDark ? 'rgba(245,245,247,0.08)' : 'rgba(29,29,31,0.06)',
      cursor: isDark ? 'rgba(255,90,31,0.10)' : 'rgba(255,77,0,0.07)',
      segments: isDark
        ? ['#FF5A1F', '#F5F5F7', '#8E8E93', '#48484A']
        : ['#FF4D00', '#1D1D1F', '#86868B', '#C7C7CC'],
      legendTop: 'Orange',
      legendRest: 'Graphite',
    };
  }
  if (styleId === 'aurora') {
    return {
      top4: isDark ? '#06B6D4' : '#0891B2',
      rest: isDark ? '#8B5CF6' : '#7C3AED',
      muted: isDark ? '#94A3B8' : '#475569',
      track: isDark ? 'rgba(248,250,252,0.07)' : 'rgba(15,23,42,0.06)',
      cursor: isDark ? 'rgba(139,92,246,0.14)' : 'rgba(124,58,237,0.08)',
      segments: isDark
        ? ['#8B5CF6', '#06B6D4', '#A78BFA', '#22D3EE']
        : ['#7C3AED', '#06B6D4', '#A78BFA', '#67E8F9'],
      legendTop: 'Cyan',
      legendRest: 'Violet',
    };
  }
  /* Editorial Luxury：深林绿 #1B4332 / 古铜金 #C5A46D；夜间书房 #52B788 / #C5A46D */
  return {
    top4: '#C5A46D',
    rest: isDark ? '#52B788' : '#1B4332',
    muted: isDark ? '#A39A8C' : '#5E584F',
    track: isDark ? 'rgba(242,236,225,0.06)' : 'rgba(22,20,18,0.05)',
    cursor: isDark ? 'rgba(197,164,109,0.08)' : 'rgba(27,67,50,0.05)',
    segments: isDark
      ? ['#52B788', '#C5A46D', '#2D6A4F', '#9A8051']
      : ['#1B4332', '#C5A46D', '#2D6A4F', '#A98A57'],
    legendTop: 'Brass',
    legendRest: 'Forest',
  };
}

const SHORT_LABELS: Record<string, string> = {
  'ui-ux-pro-max': 'UI UX Pro Max',
  'taste-skill': 'Taste Skill',
  impeccable: 'Impeccable',
  'emil-skills': 'Emil Skills',
  penpot: 'Penpot',
  'shadcn-ui': 'shadcn/ui',
  tailwindcss: 'Tailwind CSS',
  'radix-ui': 'Radix UI',
  lucide: 'Lucide',
  motion: 'Motion',
  magicui: 'Magic UI',
  'floating-ui': 'Floating UI',
  sonner: 'Sonner',
  'dnd-kit': 'dnd kit',
  recharts: 'Recharts',
  storybook: 'Storybook',
  playwright: 'Playwright',
};

const ROMAN = ['I', 'II', 'III', 'IV'] as const;

const CHAPTER_LABELS: Record<StageId, string> = {
  design: '审美规范',
  foundation: '原型组件',
  motion: '交互动效',
  verify: '浏览器验收',
};

interface ChartDatum {
  id: string;
  tickLabel: string;
  fullName: string;
  stars: number;
  color: string;
  stageName: string;
  stageIndex: number;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ payload?: ChartDatum }>;
}

interface AxisTickProps {
  x?: number;
  y?: number;
  payload?: { value?: string | number };
}

/** 自定义 Y 轴刻度：等宽字体 + 01–17 编号 */
function AxisTick({ x = 0, y = 0, payload, fill }: AxisTickProps & { fill: string }) {
  return (
    <text
      x={x}
      y={y}
      dy={4}
      textAnchor="end"
      fill={fill}
      fontSize={10.5}
      fontFamily="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    >
      {String(payload?.value ?? '')}
    </text>
  );
}

function ChartTooltip({ active, payload }: ChartTooltipProps) {
  const datum = payload?.[0]?.payload;
  if (!active || !datum) return null;
  return (
    <div className="rounded-card border border-line bg-surface px-3.5 py-2.5 shadow-elev">
      <p className="font-serif text-[14px] font-bold text-ink">{datum.fullName}</p>
      <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
        Chapter 0{datum.stageIndex} · {datum.stageName}
      </p>
      <p
        className="mt-2 inline-flex items-center gap-1.5 font-mono text-[13px] font-bold tabular-nums"
        style={{ color: datum.color }}
      >
        <Star className="h-3.5 w-3.5 fill-current" />
        {formatFullNumber(datum.stars)} stars
      </p>
    </div>
  );
}

interface OverviewProps {
  isDark: boolean;
  styleId: StyleId;
  activeStage: StageId | 'all';
  onPickStage: (stage: StageId | 'all') => void;
}

export function Overview({ isDark, styleId, activeStage, onPickStage }: OverviewProps) {
  /* 图表配色随时切换：editorial 古铜金/森林绿 · hardware 信号橙/石墨 · aurora 青/紫 */
  const palette = useMemo(() => getChartPalette(styleId, isDark), [styleId, isDark]);
  const FOREST = palette.rest;
  const BRONZE = palette.top4;
  const MUTED = palette.muted;
  const TRACK = palette.track;
  const SEGMENT_COLORS = palette.segments;

  const chartData = useMemo<ChartDatum[]>(
    () =>
      [...TOOLS]
        .sort((a, b) => b.stars - a.stars)
        .map((tool, index) => {
          const stage = STAGE_MAP[tool.stage];
          const short = SHORT_LABELS[tool.id] ?? tool.name;
          return {
            id: tool.id,
            tickLabel: `${String(index + 1).padStart(2, '0')}  ${short}`,
            fullName: tool.name,
            stars: tool.stars,
            color: index < 4 ? BRONZE : FOREST,
            stageName: stage.shortName,
            stageIndex: stage.index,
          };
        }),
    [BRONZE, FOREST],
  );

  const stageStars = useMemo(() => {
    const map = {} as Record<StageId, number>;
    for (const stage of STAGES) {
      map[stage.id] = getToolsByStage(stage.id).reduce((sum, tool) => sum + tool.stars, 0);
    }
    return map;
  }, []);

  return (
    <section id="overview" className="relative scroll-mt-44 border-t border-line py-16 sm:py-24 md:scroll-mt-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="01 · 全景概览"
          title="十七件神器，一张图看清全局"
          description="星标人气、篇章分布与累计影响力——先读全貌，再按篇章挑选你的组合。"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.35fr_0.9fr] lg:gap-5">
          {/* 星标分布：金融版式宽幅图表 */}
          <div className="card-surface min-w-0 overflow-hidden">
            <div className="border-b-2 border-ink px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="eyebrow text-bronze-ink">Figure 01 · Star Index</p>
                  <h3 className="mt-1.5 flex flex-wrap items-baseline gap-2 font-serif text-[22px] leading-tight tracking-tight text-ink sm:text-2xl">
                    <span className="inline-flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-bronze-ink" />
                      星标分布
                    </span>
                  </h3>
                  <p className="mt-1.5 font-mono text-[10px] tracking-[0.08em] text-muted">
                    GITHUB STARS · {STARS_VERIFIED_AT} 核验 · 按星标降序 01–17
                  </p>
                </div>
                <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-[1px]"
                      style={{ backgroundColor: BRONZE }}
                    />
                    Top 4
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-[1px]"
                      style={{ backgroundColor: FOREST }}
                    />
                    Other 13
                  </span>
                </div>
              </div>
            </div>

            <div className="px-2 pb-4 pt-4 sm:px-5">
              <div className="h-[520px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    layout="vertical"
                    margin={{ top: 0, right: 24, bottom: 0, left: 0 }}
                    barCategoryGap={7}
                  >
                    <XAxis type="number" hide />
                    <YAxis
                      type="category"
                      dataKey="tickLabel"
                      width={146}
                      tickLine={false}
                      axisLine={false}
                      tick={(props: AxisTickProps) => <AxisTick {...props} fill={MUTED} />}
                    />
                    <Tooltip
                      content={<ChartTooltip />}
                      cursor={{ fill: palette.cursor }}
                    />
                    <Bar
                      dataKey="stars"
                      barSize={11}
                      radius={[0, 1, 1, 0]}
                      background={{ fill: TRACK, radius: 1 }}
                      animationDuration={700}
                    >
                      {chartData.map((datum) => (
                        <Cell key={datum.id} fill={datum.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:px-2">
                <span>Source · GitHub REST API · Verified {STARS_VERIFIED_AT}</span>
                <span>
                  {palette.legendTop} = Top 4 · {palette.legendRest} = Remaining 13
                </span>
              </div>
            </div>
          </div>

          {/* 右侧统计 */}
          <div className="flex min-w-0 flex-col gap-4 lg:gap-5">
            <div className="card-surface relative overflow-hidden p-6 sm:p-7">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-bronze" />
              <div className="flex items-start justify-between gap-3">
                <p className="spec-label">Total Stars · 累计星标</p>
                <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-forest">
                  <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                  Verified
                </span>
              </div>
              <p className="mt-3 font-serif text-[46px] leading-none tracking-tight text-ink tabular-nums sm:text-[54px]">
                {formatWan(TOTAL_STARS).replace(' ', '')}
                <span className="ml-0.5 align-top font-serif text-2xl italic text-bronze-ink">
                  +
                </span>
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                17 个开源项目的累计 GitHub 星标，经 GitHub REST API 核验。
              </p>

              <div className="mt-6 flex h-2 w-full overflow-hidden rounded-[1px] border border-line bg-recessed">
                {STAGES.map((stage, index) => (
                  <div
                    key={stage.id}
                    className="h-full transition-all duration-700 ease-editorial"
                    style={{
                      width: `${(stageStars[stage.id] / TOTAL_STARS) * 100}%`,
                      backgroundColor: SEGMENT_COLORS[index % SEGMENT_COLORS.length],
                    }}
                    title={`${stage.name}：${((stageStars[stage.id] / TOTAL_STARS) * 100).toFixed(1)}%`}
                  />
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5">
                {STAGES.map((stage, index) => (
                  <div
                    key={stage.id}
                    className="flex items-center justify-between font-mono text-[10.5px] text-muted"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-[1px]"
                        style={{ backgroundColor: SEGMENT_COLORS[index % SEGMENT_COLORS.length] }}
                      />
                      <span className="font-serif italic text-bronze-ink">{ROMAN[index]}</span>
                      {CHAPTER_LABELS[stage.id]}
                    </span>
                    <span className="font-semibold text-ink tabular-nums">
                      {((stageStars[stage.id] / TOTAL_STARS) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 篇章覆盖 */}
            <div className="card-surface p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 border-b border-line px-1 pb-3">
                <h3 className="eyebrow text-ink">Chapters · 阶段覆盖</h3>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                  点击筛选导航 ↓
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {STAGES.map((stage, index) => {
                  const stageTools = getToolsByStage(stage.id);
                  const selected = activeStage === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => onPickStage(selected ? 'all' : stage.id)}
                      aria-pressed={selected}
                      className={cn(
                        'group flex w-full items-center gap-3 rounded-card border p-2.5 text-left transition-all duration-300 ease-editorial',
                        selected
                          ? 'border-forest bg-forest/[0.06] shadow-card'
                          : 'border-line bg-surface hover:border-line-strong hover:bg-recessed/50',
                      )}
                    >
                      <span
                        className={cn(
                          'grid h-9 w-9 shrink-0 place-items-center rounded-chip border font-serif text-[15px] italic leading-none transition-colors duration-300',
                          selected
                            ? 'border-forest bg-forest text-on-accent'
                            : 'border-line bg-recessed text-bronze-ink',
                        )}
                      >
                        {ROMAN[index]}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-semibold text-ink">
                          {CHAPTER_LABELS[stage.id]}
                          <span className="ml-1.5 font-normal text-muted">{stage.name}</span>
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] text-muted">
                          {stageTools.length} 件 · {formatWan(stageStars[stage.id])} 星标
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-all duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
