import { ArrowUp } from 'lucide-react';
import { STARS_VERIFIED_AT } from '../data/tools';

const FOOTER_LINKS = [
  { href: '#overview', label: '全景概览', code: '01' },
  { href: '#directory', label: '神器导航', code: '02' },
  { href: '#builder', label: '套件组合器', code: '03' },
  { href: '#lab', label: '互动实验室', code: '04' },
];

/** 版权页（Colophon）：面板底色与强调色随当前设计风格 token 切换 */
export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative mt-16 overflow-hidden bg-panel text-panel-ink">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-bronze" />
      <div className="container-page py-12 sm:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-btn border border-panel-accent/60 bg-panel-ink/[0.06] font-serif text-[16px] font-bold italic text-panel-accent">
                17
              </span>
              <div>
                <p className="font-serif text-[19px] font-bold leading-tight tracking-tight">
                  AI 全栈 UI/UX 工作室
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-panel-ink/55">
                  Issue No. 01 · 2026 · The Editorial Edition
                </p>
              </div>
            </div>
            <p className="mt-4 text-[12.5px] leading-[1.9] text-panel-ink/70">
              本项目基于开源模板{' '}
              <a
                href="https://github.com/dambrubaba/directory-boilerplate"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-panel-accent underline decoration-panel-accent/40 underline-offset-2 transition-opacity hover:opacity-80"
              >
                dambrubaba/directory-boilerplate
              </a>
              （MIT License）二次开发，遵循「先复用，不从零造轮子」原则。17 个项目的名称、图标与许可证归各自作者所有；星标数于 {STARS_VERIFIED_AT} 通过 GitHub API 核验，会随时间变化。
            </p>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-panel-ink/40">
              Colophon · S/N 2026-1220-UIUX17 · Rev 1.1 · 3-Style Live Edition
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-3 text-[12.5px]" aria-label="页脚导航">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-2 text-panel-ink/75 transition-colors duration-300 hover:text-panel-ink"
              >
                <span className="font-serif text-[13px] italic text-panel-accent">{link.code}</span>
                <span className="border-b border-transparent pb-px transition-colors duration-300 group-hover:border-panel-accent">
                  {link.label}
                </span>
              </a>
            ))}
            <a
              href="https://github.com/dambrubaba/directory-boilerplate"
              target="_blank"
              rel="noopener noreferrer"
              className="text-panel-ink/75 transition-colors duration-300 hover:text-panel-ink"
            >
              基座模板 GitHub
            </a>
            <a
              href="https://github.com/dambrubaba/directory-boilerplate/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-panel-ink/75 transition-colors duration-300 hover:text-panel-ink"
            >
              MIT License
            </a>
          </nav>
        </div>

        <div className="mt-9 flex flex-col items-center justify-between gap-3 border-t border-panel-ink/15 pt-6 font-mono text-[10px] tracking-[0.04em] text-panel-ink/55 sm:flex-row">
          <p className="inline-flex items-center gap-1.5">
            Made with <span className="text-panel-accent">♥</span> for jart · MIT License · 数据核验于{' '}
            {STARS_VERIFIED_AT}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-btn border border-panel-ink/25 px-3 py-1.5 text-panel-ink/80 transition-all duration-300 ease-editorial hover:border-panel-accent hover:text-panel-accent active:translate-y-px"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            回到顶部
          </button>
        </div>
      </div>
    </footer>
  );
}
