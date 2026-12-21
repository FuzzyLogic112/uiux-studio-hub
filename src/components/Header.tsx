import { ArrowRight, Github, Moon, Sun } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { cn } from '../lib/utils';
import type { StyleId } from '../hooks/useStyle';
import { StyleSwitcher } from './StyleSwitcher';

const NAV_ITEMS = [
  { id: 'overview', label: '全景概览', code: '01' },
  { id: 'directory', label: '神器导航', code: '02' },
  { id: 'builder', label: '套件组合器', code: '03', showCount: true },
  { id: 'lab', label: '互动实验室', code: '04' },
] as const;

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  styleId: StyleId;
  onSelectStyle: (id: StyleId) => void;
  activeSection: string;
  selectedCount: number;
  onNavigate: (id: string) => void;
}

/** 编辑部报头式导航：衬线字母徽标 + ISSUE NO. 01 · 2026，中部文字链接，右侧 3 合 1 风格切换 + 主题切换 + 主 CTA */
export function Header({
  isDark,
  onToggleTheme,
  styleId,
  onSelectStyle,
  activeSection,
  selectedCount,
  onNavigate,
}: HeaderProps) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 240, damping: 40, mass: 0.4 });

  const isActive = (id: string) =>
    activeSection === id || (activeSection === 'top' && id === 'overview');

  return (
    <>
      {/* 视口最顶部 2px 阅读进度线（社论古铜金 / 手册信号橙 / 极光紫青渐变） */}
      <motion.div
        data-reading-progress
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-bronze"
      />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 pt-[2px] backdrop-blur-md">
        <div className="container-page">
          <div className="flex h-16 items-center justify-between gap-2">
            {/* 左：字母徽标 + 刊号 */}
            <button
              type="button"
              onClick={() => onNavigate('top')}
              className="group flex min-w-0 shrink items-center gap-2.5 text-left"
              aria-label="回到顶部"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-btn border border-forest bg-forest font-serif text-[15px] font-bold italic leading-none text-on-accent shadow-card transition-colors duration-300 ease-editorial group-hover:bg-forest-hover">
                17
              </span>
              <span className="min-w-0 leading-none">
                <span className="hidden font-serif text-[15.5px] font-bold tracking-tight text-ink lg:block">
                  AI UI/UX 工作室
                </span>
                <span className="block whitespace-nowrap font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.2em] lg:mt-1 lg:tracking-[0.22em]">
                  Issue No. 01 · 2026
                </span>
              </span>
            </button>

            {/* 中：桌面端文字导航（青铜下划线指示） */}
            <nav className="hidden items-center gap-4 md:flex xl:gap-6" aria-label="页面分区">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'inline-flex items-center gap-1.5 border-b-2 py-1 text-[13px] font-medium transition-colors duration-300 ease-editorial',
                      active
                        ? 'border-bronze text-ink'
                        : 'border-transparent text-muted hover:border-line-strong hover:text-ink',
                    )}
                  >
                    <span
                      className={cn(
                        'hidden font-mono text-[9px] font-bold tracking-[0.1em] xl:inline',
                        active ? 'text-bronze-ink' : 'text-muted/60',
                      )}
                    >
                      {item.code}
                    </span>
                    <span>{item.label}</span>
                    {'showCount' in item && item.showCount ? (
                      <span className="inline-flex h-[17px] min-w-[19px] items-center justify-center rounded-chip bg-forest px-1 font-mono text-[9.5px] font-bold leading-none text-on-accent">
                        {selectedCount}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>

            {/* 右：风格切换（lg+） + GitHub + 主题切换 + 主 CTA */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <StyleSwitcher variant="desktop" styleId={styleId} onSelect={onSelectStyle} />

              <a
                href="https://github.com/dambrubaba/directory-boilerplate"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="基座模板 GitHub 仓库"
                title="基于 dambrubaba/directory-boilerplate (MIT) 二次开发"
                className="icon-btn hidden h-8 w-8 xl:inline-flex"
              >
                <Github className="h-3.5 w-3.5" />
              </a>

              <div
                className="flex items-center rounded-btn border border-line bg-surface p-0.5"
                role="group"
                aria-label="主题切换"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (isDark) onToggleTheme();
                  }}
                  aria-label={isDark ? '切换到浅色模式' : '浅色模式（当前）'}
                  aria-pressed={!isDark}
                  title={isDark ? '切换到浅色模式' : '浅色模式（当前）'}
                  className={cn(
                    'grid h-7 w-7 place-items-center rounded-chip transition-colors duration-300 ease-editorial active:scale-95',
                    !isDark ? 'bg-recessed text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  <Sun className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!isDark) onToggleTheme();
                  }}
                  aria-label={isDark ? '深色模式（当前）' : '切换到深色模式'}
                  aria-pressed={isDark}
                  title={isDark ? '深色模式（当前）' : '切换到深色模式'}
                  className={cn(
                    'grid h-7 w-7 place-items-center rounded-chip transition-colors duration-300 ease-editorial active:scale-95',
                    isDark ? 'bg-recessed text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  <Moon className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('builder')}
                className="btn-primary group shrink-0 px-3 py-2 text-xs sm:px-4"
              >
                <span className="hidden xl:inline">组合我的套件</span>
                <span className="xl:hidden">组合套件</span>
                <ArrowRight className="cta-arrow h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 移动端文字导航（可横向滚动） */}
          <nav
            className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto border-t border-line px-4 pb-2 pt-2.5 md:hidden"
            aria-label="页面分区（移动端）"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1.5 border-b-2 pb-1 text-xs font-medium transition-colors duration-300 ease-editorial',
                    active
                      ? 'border-bronze text-ink'
                      : 'border-transparent text-muted hover:text-ink',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[9px] font-bold',
                      active ? 'text-bronze-ink' : 'text-muted/60',
                    )}
                  >
                    {item.code}
                  </span>
                  <span>{item.label}</span>
                  {'showCount' in item && item.showCount ? (
                    <span className="inline-flex h-4 min-w-[17px] items-center justify-center rounded-chip bg-forest px-1 font-mono text-[9px] font-bold leading-none text-on-accent">
                      {selectedCount}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* 移动 / 平板菜单：3 合 1 风格切换行（< lg） */}
          <div className="-mx-4 flex items-center gap-2.5 border-t border-line px-4 py-2 lg:hidden">
            <span className="shrink-0 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
              Style
            </span>
            <StyleSwitcher variant="mobile" styleId={styleId} onSelect={onSelectStyle} />
          </div>
        </div>
      </header>
    </>
  );
}
