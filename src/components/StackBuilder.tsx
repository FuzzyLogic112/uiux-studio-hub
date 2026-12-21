import { useMemo } from 'react';
import {
  Check,
  Eye,
  LayoutDashboard,
  Rocket,
  Sparkles,
  Star,
  Terminal,
  Trash2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { STAGES, STAGE_MAP, TOOLS, getToolsByStage } from '../data/tools';
import {
  PRESETS,
  buildInstallBundle,
  buildPrompt,
  orderTools,
  resolvePresetIds,
  type Preset,
} from '../lib/stack';
import type { StageId, Tool } from '../types/tool';
import { cn, formatStars } from '../lib/utils';
import { SectionHeading } from './SectionHeading';
import { CopyButton } from './CopyButton';

const KIND_LABEL: Record<Tool['kind'], string> = {
  skill: 'Skill',
  lib: '组件 / 库',
  cli: 'CLI 工具',
  platform: '设计平台',
};

const ROMAN = ['I', 'II', 'III', 'IV'] as const;

const CHAPTER_LABELS: Record<StageId, string> = {
  design: '审美规范',
  foundation: '原型组件',
  motion: '交互动效',
  verify: '浏览器验收',
};

function PresetIcon({ name, className }: { name: Preset['icon']; className?: string }) {
  const Icon =
    name === 'rocket'
      ? Rocket
      : name === 'layout-dashboard'
        ? LayoutDashboard
        : name === 'eye'
          ? Eye
          : Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}

interface StackBuilderProps {
  selected: string[];
  onToggle: (id: string) => void;
  onSelectPreset: (presetId: string) => void;
  onClear: () => void;
  activePresetId: string | null;
}

export function StackBuilder({
  selected,
  onToggle,
  onSelectPreset,
  onClear,
  activePresetId,
}: StackBuilderProps) {
  const ordered = useMemo(() => orderTools(selected), [selected]);
  const bundle = useMemo(() => buildInstallBundle(selected), [selected]);
  const prompt = useMemo(() => buildPrompt(selected), [selected]);

  const handlePreset = (preset: Preset) => {
    const count = resolvePresetIds(preset).length;
    onSelectPreset(preset.id);
    toast.success(`已切换预设：${preset.name}`, {
      description: `已选中 ${count} 件神器 · 右侧点单摘要已同步更新`,
    });
  };

  const handleClear = () => {
    onClear();
    toast.info('已清空所选神器', { description: '重新勾选左侧点单页，或点选上方预设' });
  };

  return (
    <section id="builder" className="relative scroll-mt-44 border-t border-line py-16 sm:py-24 md:scroll-mt-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="03 · 套件组合器"
          title="专栏点单清单"
          description="像在编辑部点单一样勾选神器，或直接点选 MENU 预设；右侧实时生成安装命令与可直接粘贴给 Codex / Claude / Cursor 的 AI Coding Prompt（内置「先复用，不从零造轮子」原则）。"
        />

        {/* MENU 预设 */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {PRESETS.map((preset, index) => {
            const active = activePresetId === preset.id;
            const count = resolvePresetIds(preset).length;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePreset(preset)}
                aria-pressed={active}
                className={cn(
                  'group relative overflow-hidden rounded-card border bg-surface p-4 text-left shadow-card transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:shadow-elev active:translate-y-0',
                  active ? 'border-forest' : 'border-line hover:border-line-strong',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-bronze-ink">
                    Menu · P-0{index + 1}
                  </span>
                  {active ? (
                    <span className="whitespace-nowrap rounded-chip bg-forest px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-on-accent">
                      已点
                    </span>
                  ) : null}
                </div>
                <span className="mt-2.5 flex items-center gap-2.5">
                  <span
                    className={cn(
                      'grid h-8 w-8 shrink-0 place-items-center rounded-chip border transition-colors duration-300 ease-editorial',
                      active
                        ? 'border-forest bg-forest text-on-accent'
                        : 'border-line bg-recessed text-forest',
                    )}
                  >
                    <PresetIcon name={preset.icon} className="h-4 w-4" />
                  </span>
                  <span className="font-serif text-[17px] font-bold leading-tight text-ink">
                    {preset.name}
                  </span>
                </span>
                <span className="mt-2 block text-[11.5px] leading-relaxed text-muted">
                  {preset.description}
                </span>
                <span className="mt-2.5 block font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                  {count} 件套
                </span>
                {active ? (
                  <motion.span
                    layoutId="preset-bar"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-bronze"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-5">
          {/* 左：点单单页 */}
          <div className="card-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-1 pb-3">
              <div>
                <p className="eyebrow text-bronze-ink">Order Sheet · 点单单页</p>
                <h3 className="mt-1 font-serif text-[21px] font-bold tracking-tight text-ink">
                  挑选你的神器
                </h3>
                <p className="mt-1 font-mono text-[10px] text-muted">
                  已选{' '}
                  <span className="font-bold text-forest tabular-nums">{ordered.length}</span> /{' '}
                  {TOOLS.length} 件
                </p>
              </div>
              <button
                type="button"
                onClick={handleClear}
                disabled={ordered.length === 0}
                className="key-sm px-3 py-1.5 text-[11px] disabled:pointer-events-none disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                清空
              </button>
            </div>

            <div className="mt-1">
              {STAGES.map((stage, stageIndex) => {
                const stageTools = getToolsByStage(stage.id);
                const selectedInStage = ordered.filter((tool) => tool.stage === stage.id).length;
                return (
                  <div key={stage.id}>
                    <div className="flex items-center gap-2 px-1 pb-2 pt-4">
                      <span className="font-serif text-[15px] italic leading-none text-bronze-ink">
                        {ROMAN[stageIndex]}.
                      </span>
                      <h4 className="text-[12px] font-semibold text-ink">
                        {CHAPTER_LABELS[stage.id]}
                      </h4>
                      <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:inline">
                        // {stage.shortName}
                      </span>
                      <span className="ml-auto font-mono text-[10px] text-muted tabular-nums">
                        {selectedInStage}/{stageTools.length}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      {stageTools.map((tool) => {
                        const checked = selected.includes(tool.id);
                        return (
                          <button
                            key={tool.id}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => onToggle(tool.id)}
                            className={cn(
                              'group flex w-full items-center gap-2.5 rounded-card border px-3 py-2 text-left transition-all duration-300 ease-editorial active:translate-y-px',
                              checked
                                ? 'border-forest/60 bg-forest/[0.06]'
                                : 'border-line bg-surface hover:border-line-strong hover:bg-recessed/60',
                            )}
                          >
                            {/* 4px 方框勾选 */}
                            <span
                              className={cn(
                                'grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[4px] border transition-colors duration-300 ease-editorial',
                                checked
                                  ? 'border-forest bg-forest text-on-accent'
                                  : 'border-line-strong bg-surface',
                              )}
                            >
                              {checked ? (
                                <motion.span
                                  initial={{ scale: 0.4, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ type: 'spring', stiffness: 520, damping: 26 }}
                                  className="inline-flex"
                                >
                                  <Check className="h-3 w-3" strokeWidth={3} />
                                </motion.span>
                              ) : null}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[13px] font-semibold leading-tight text-ink">
                                {tool.name}
                              </span>
                              <span className="block truncate text-[10.5px] text-muted">
                                {tool.useCases[0]} · {KIND_LABEL[tool.kind]}
                              </span>
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[10px] text-muted tabular-nums">
                              <Star className="h-2.5 w-2.5 fill-bronze text-bronze" />
                              {formatStars(tool.stars)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 右：实时生成结果（深林绿摘要面板 + 纸面输出） */}
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-card border border-line bg-surface shadow-elev">
              {/* 摘要面板（颜色随当前风格 token：深林绿 / 信号橙石墨 / 极光深空） */}
              <div className="relative bg-panel px-5 py-5 text-panel-ink sm:px-6">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-bronze" />
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-panel-accent">
                      Bespoke Order · 专栏点单摘要
                    </p>
                    <h3 className="mt-1.5 flex items-center gap-2 font-serif text-[21px] font-bold leading-tight">
                      <Terminal className="h-4 w-4 text-panel-accent" />
                      实时生成结果
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-chip border border-panel-ink/20 px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-panel-ink">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-panel-accent" />
                    实时同步
                  </span>
                </div>

                <p className="mt-3 font-serif text-[40px] leading-none tabular-nums">
                  {ordered.length}
                  <span className="ml-1.5 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-panel-ink/70">
                    / {TOOLS.length} 件已点
                  </span>
                </p>

                {ordered.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ordered.map((tool) => {
                      const stage = STAGE_MAP[tool.stage];
                      return (
                        <span
                          key={tool.id}
                          className="inline-flex items-center gap-1.5 rounded-chip border border-panel-ink/20 bg-panel-ink/[0.08] px-2 py-0.5 font-mono text-[10px] text-panel-ink"
                        >
                          <span className="font-serif italic text-panel-accent">
                            {ROMAN[stage.index - 1]}
                          </span>
                          {tool.name}
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-3 text-[12px] leading-relaxed text-panel-ink/70">
                    从左侧点单单页勾选至少一件神器，或点选上方的 MENU 预设。
                  </p>
                )}
              </div>

              {ordered.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                  <div className="grid h-12 w-12 place-items-center rounded-card border border-line bg-recessed text-bronze-ink">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-serif text-[18px] font-bold text-ink">
                    还没有选择任何神器
                  </h4>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
                    从左侧勾选至少一个神器，或点选上方的「极速落地页」「后台管理系统」等预设，这里会立即生成安装命令与 AI Coding Prompt。
                  </p>
                </div>
              ) : (
                <div className="space-y-5 p-5 sm:p-6">
                  {/* ① 安装命令 */}
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                        ① 安装命令
                        {bundle.packages.length > 0 ? (
                          <span className="ml-1.5 font-normal normal-case tracking-normal text-muted">
                            · {bundle.packages.length} 个 npm 依赖
                          </span>
                        ) : null}
                      </h4>
                      <CopyButton
                        text={bundle.fullScript}
                        label="全部安装命令"
                        toastMessage="已复制全部安装命令"
                        toastDescription="粘贴到终端即可开始安装"
                        variant="pill"
                      />
                    </div>
                    <div className="code-surface thin-scrollbar max-h-60 overflow-auto p-4 text-[11.5px] leading-relaxed">
                      {bundle.npmInstall ? (
                        <div className={bundle.commands.length > 0 ? 'mb-3' : undefined}>
                          <p className="mb-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
                            NPM 依赖
                          </p>
                          <pre className="whitespace-pre-wrap break-all">
                            <code>
                              <span className="select-none text-bronze-ink">$ </span>
                              {bundle.npmInstall}
                            </code>
                          </pre>
                        </div>
                      ) : null}
                      {bundle.commands.length > 0 ? (
                        <div>
                          <p className="mb-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
                            SKILLS / 脚手架 / 设计平台
                          </p>
                          <pre className="whitespace-pre-wrap break-all">
                            <code>
                              {bundle.commands.map((cmd, index) =>
                                cmd.startsWith('#') ? (
                                  <span key={index} className="block text-muted">
                                    {cmd}
                                  </span>
                                ) : (
                                  <span key={index} className="block">
                                    <span className="select-none text-bronze-ink">$ </span>
                                    {cmd}
                                  </span>
                                ),
                              )}
                            </code>
                          </pre>
                        </div>
                      ) : null}
                      {!bundle.npmInstall && bundle.commands.length === 0 ? (
                        <p className="font-mono text-xs text-muted">
                          当前所选没有可直接执行的安装命令，请查看神器详情中的使用说明。
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* ② AI Coding Prompt */}
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                        ② AI Coding Prompt
                        <span className="ml-1.5 font-normal normal-case tracking-normal text-muted">
                          · 给 Codex / Claude / Cursor
                        </span>
                      </h4>
                      <CopyButton
                        text={prompt}
                        label="AI Coding Prompt"
                        toastMessage="已复制 AI Coding Prompt"
                        toastDescription="粘贴到 Codex / Claude / Cursor 即可使用"
                        variant="pill"
                      />
                    </div>
                    <pre className="code-surface thin-scrollbar max-h-[380px] overflow-auto whitespace-pre-wrap p-4 text-[11.5px] leading-relaxed">
                      <code>{prompt}</code>
                    </pre>
                  </div>

                  <CopyButton
                    text={prompt}
                    label="AI Coding Prompt"
                    toastMessage="已复制 AI Coding Prompt"
                    toastDescription="粘贴到 Codex / Claude / Cursor 即可使用"
                    variant="primary"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
