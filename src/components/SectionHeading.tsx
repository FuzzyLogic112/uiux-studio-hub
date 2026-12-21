import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}

/** 社论版式分区标题：No. 编号 + 青铜细线 + 等宽小标 + 衬线大标题 */
export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  const [code, ...rest] = eyebrow.split('·');
  const label = rest.join('·').trim();

  return (
    <div className={cn('mb-10 max-w-4xl sm:mb-12', className)}>
      <div className="flex items-center gap-3">
        <span className="font-serif text-[15px] italic leading-none text-bronze-ink">
          No. {code.trim()}
        </span>
        <span aria-hidden="true" className="h-px w-7 bg-bronze" />
        <p className="eyebrow text-muted">{label || eyebrow}</p>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted sm:inline">
          AI UI/UX Studio · Issue 01
        </span>
      </div>
      <h2 className="mt-5 font-serif text-[30px] font-bold leading-[1.18] tracking-[-0.015em] text-ink sm:text-[40px]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-[14.5px] leading-[1.85] text-muted sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
