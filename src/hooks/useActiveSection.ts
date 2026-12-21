import { useEffect, useState } from 'react';

/** 根据滚动位置返回当前所在的分区 id，用于高亮顶部导航 */
export function useActiveSection(sectionIds: string[], offset = 160): string {
  const [active, setActive] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const onScroll = () => {
      let current = sectionIds[0] ?? '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - offset <= 0) {
          current = id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds, offset]);

  return active;
}
