import { useCallback, useMemo, useState } from 'react';
import { TOOLS } from '../data/tools';
import { PRESETS, resolvePresetIds } from '../lib/stack';

const STORAGE_KEY = 'uiux-stack-v1';
const DEFAULT_PRESET_ID = 'landing';

function getDefaultIds(): string[] {
  return resolvePresetIds(PRESETS.find((preset) => preset.id === DEFAULT_PRESET_ID) ?? PRESETS[0]);
}

function loadInitialSelection(): string[] {
  if (typeof window === 'undefined') return getDefaultIds();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultIds();
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const valid = new Set(TOOLS.map((tool) => tool.id));
      const filtered = parsed.filter((id): id is string => typeof id === 'string' && valid.has(id));
      return [...new Set(filtered)];
    }
  } catch {
    // 数据损坏时回退到默认预设
  }
  return getDefaultIds();
}

function persist(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // 忽略隐私模式下的存储异常
  }
}

function sameSet(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const setA = new Set(a);
  return b.every((item) => setA.has(item));
}

export function useStack() {
  const [selected, setSelected] = useState<string[]>(loadInitialSelection);

  const update = useCallback((next: string[]) => {
    setSelected(next);
    persist(next);
  }, []);

  const toggle = useCallback(
    (id: string) => {
      setSelected((prev) => {
        const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
        persist(next);
        return next;
      });
    },
    [],
  );

  const selectPreset = useCallback(
    (presetId: string) => {
      const preset = PRESETS.find((item) => item.id === presetId);
      if (!preset) return;
      update(resolvePresetIds(preset));
    },
    [update],
  );

  const clear = useCallback(() => update([]), [update]);

  const activePresetId = useMemo(() => {
    const match = PRESETS.find((preset) => sameSet(selected, resolvePresetIds(preset)));
    return match ? match.id : null;
  }, [selected]);

  const isSelected = useCallback((id: string) => selected.includes(id), [selected]);

  return { selected, isSelected, toggle, selectPreset, clear, activePresetId };
}
