import { useCallback, useEffect, useState } from 'react';

export type StyleId = 'editorial' | 'hardware' | 'aurora';

export interface StyleOption {
  id: StyleId;
  emoji: string;
  /** 导航切换器短标签 */
  label: string;
  /** 中文全称 */
  fullLabel: string;
  /** 英文 / 说明（title 提示） */
  title: string;
}

export const STYLE_OPTIONS: StyleOption[] = [
  {
    id: 'editorial',
    emoji: '🏛️',
    label: '社论',
    fullLabel: '社论编辑风',
    title: 'Editorial Luxury · 社论编辑风（暖羊皮纸 / 夜间书房）',
  },
  {
    id: 'hardware',
    emoji: '📓',
    label: '手册',
    fullLabel: '工程手册风',
    title: 'Teenage Engineering × Apple.com · 工程手册风',
  },
  {
    id: 'aurora',
    emoji: '🌌',
    label: '极光',
    fullLabel: '极光暗黑风',
    title: 'Aurora Dark · 极光暗黑风',
  },
];

export const STYLE_IDS: StyleId[] = STYLE_OPTIONS.map((option) => option.id);

export const STYLE_STORAGE_KEY = 'uiux_hub_style';

const DEFAULT_STYLE: StyleId = 'editorial';

function getInitialStyle(): StyleId {
  if (typeof window === 'undefined') return DEFAULT_STYLE;
  try {
    const stored = window.localStorage.getItem(STYLE_STORAGE_KEY);
    if (stored === 'editorial' || stored === 'hardware' || stored === 'aurora') return stored;
  } catch {
    // 忽略隐私模式下的存储异常
  }
  return DEFAULT_STYLE;
}

export function useStyle() {
  const [styleId, setStyleId] = useState<StyleId>(getInitialStyle);

  useEffect(() => {
    document.documentElement.dataset.style = styleId;
    try {
      window.localStorage.setItem(STYLE_STORAGE_KEY, styleId);
    } catch {
      // 忽略隐私模式下的存储异常
    }
  }, [styleId]);

  const selectStyle = useCallback((next: StyleId) => setStyleId(next), []);

  return { styleId, setStyleId, selectStyle };
}
