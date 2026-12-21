import { motion } from 'motion/react';
import { STYLE_OPTIONS, type StyleId } from '../hooks/useStyle';
import { cn } from '../lib/utils';

interface StyleSwitcherProps {
  styleId: StyleId;
  onSelect: (id: StyleId) => void;
  /** desktop = 顶栏内联（lg+）；mobile = 移动 / 平板菜单行（<lg） */
  variant: 'desktop' | 'mobile';
}

/**
 * 三合一设计风格切换器：🏛️ 社论 / 📓 手册 / 🌌 极光
 * 紧凑分段控件 + Motion layoutId 弹簧滑块指示器；桌面顶栏与移动菜单复用同一套按钮。
 */
export function StyleSwitcher({ styleId, onSelect, variant }: StyleSwitcherProps) {
  const isDesktop = variant === 'desktop';

  return (
    <div
      data-style-switcher={variant}
      role="group"
      aria-label={isDesktop ? '设计风格切换' : '设计风格切换（移动端）'}
      className={cn(
        'items-center border border-line bg-surface p-0.5',
        isDesktop
          ? 'hidden rounded-btn lg:flex'
          : 'flex flex-1 justify-between gap-0.5 rounded-btn sm:flex-none sm:justify-start',
      )}
    >
      {STYLE_OPTIONS.map((option) => {
        const active = styleId === option.id;
        return (
          <button
            key={option.id}
            type="button"
            data-style-option={option.id}
            onClick={() => onSelect(option.id)}
            aria-pressed={active}
            aria-label={`${option.fullLabel}${active ? '（当前）' : ''}`}
            title={option.title}
            className={cn(
              'relative inline-flex h-7 shrink-0 items-center justify-center gap-1 rounded-chip font-semibold transition-all duration-300 ease-editorial active:scale-95',
              isDesktop ? 'px-2 text-[11px] xl:px-2.5' : 'flex-1 px-2.5 text-[11.5px] sm:flex-none',
              active ? 'text-on-accent' : 'text-muted hover:text-ink',
            )}
          >
            {active ? (
              <motion.span
                layoutId={isDesktop ? 'style-thumb-desktop' : 'style-thumb-mobile'}
                className="absolute inset-0 rounded-chip bg-forest shadow-sm"
                transition={{ type: 'spring', stiffness: 480, damping: 34, mass: 0.7 }}
              />
            ) : null}
            <span className="relative z-10 leading-none" aria-hidden="true">
              {option.emoji}
            </span>
            <span
              className={cn(
                'relative z-10 whitespace-nowrap leading-none',
                isDesktop && 'hidden xl:inline',
              )}
            >
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
