import {
  BadgeCheck,
  BarChart3,
  BellRing,
  BookOpen,
  Component,
  Feather,
  GripVertical,
  Layers,
  MonitorCheck,
  MousePointer2,
  Palette,
  PenTool,
  Shapes,
  Sparkles,
  Wand2,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import type { ToolIconName } from '../types/tool';

const ICON_MAP: Record<ToolIconName, LucideIcon> = {
  palette: Palette,
  'badge-check': BadgeCheck,
  feather: Feather,
  'pen-tool': PenTool,
  component: Component,
  wind: Wind,
  layers: Layers,
  shapes: Shapes,
  'wand-2': Wand2,
  sparkles: Sparkles,
  'mouse-pointer-2': MousePointer2,
  'bell-ring': BellRing,
  'grip-vertical': GripVertical,
  'bar-chart-3': BarChart3,
  'book-open': BookOpen,
  'monitor-check': MonitorCheck,
};

interface ToolIconProps {
  name: ToolIconName;
  className?: string;
}

export function ToolIcon({ name, className }: ToolIconProps) {
  const Icon = ICON_MAP[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
