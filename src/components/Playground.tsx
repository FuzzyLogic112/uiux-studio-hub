import { useEffect, useRef, useState } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { AnimatePresence, motion } from 'motion/react';
import { toast } from 'sonner';
import {
  ArrowUpRight,
  BellRing,
  CircleAlert,
  CircleCheck,
  GripVertical,
  Info,
  Layers,
  LoaderCircle,
  RotateCcw,
  Sparkles,
  Wand2,
  type LucideIcon,
} from 'lucide-react';
import { STAGE_MAP } from '../data/tools';
import type { StageId } from '../types/tool';
import { cn } from '../lib/utils';
import { SectionHeading } from './SectionHeading';
import { CopyButton } from './CopyButton';

const ROMAN = ['I', 'II', 'III', 'IV'] as const;

export function Playground() {
  return (
    <section id="lab" className="relative scroll-mt-44 border-t border-line py-16 sm:py-24 md:scroll-mt-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="04 · 互动实验室"
          title="亲手感受一下「手感」"
          description="不是截图，也不是视频——下面每个演示都由本页推荐的真·开源库（Sonner / dnd-kit / Motion）实时驱动，点一点、拖一拖就能感受到差别。"
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          <ToastLab />
          <MotionLab />
        </div>
        <div className="mt-4 sm:mt-5">
          <KanbanLab />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Sonner 轻提示 ───────────────────────── */

const TOAST_CODE = {
  success: "toast.success('已复制到剪贴板', { description: 'AI Coding Prompt 已准备就绪' })",
  info: "toast.info('已加入我的套件', { description: 'Motion 已添加到组合器' })",
  loading:
    "const id = toast.loading('正在生成界面规范…')\nsetTimeout(() => toast.success('界面规范已生成', { id }), 1500)",
  error: "toast.error('构建失败', { description: '请检查依赖版本是否兼容' })",
} as const;

type ToastKind = keyof typeof TOAST_CODE;

function ToastLab() {
  const [last, setLast] = useState<ToastKind>('success');
  const [loading, setLoading] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    },
    [],
  );

  const fire = (kind: ToastKind) => {
    setLast(kind);
    if (kind === 'success') {
      toast.success('已复制到剪贴板', { description: 'AI Coding Prompt 已准备就绪' });
    } else if (kind === 'info') {
      toast.info('已加入我的套件', { description: 'Motion 已添加到组合器' });
    } else if (kind === 'error') {
      toast.error('构建失败', { description: '请检查依赖版本是否兼容' });
    } else {
      setLoading(true);
      const id = toast.loading('正在生成界面规范…', {
        description: 'ui-ux-pro-max 正在读取行业风格库',
      });
      const timer = window.setTimeout(() => {
        toast.success('界面规范已生成', {
          id,
          description: '配色 / 字体 / 间距已写入 tokens.css',
        });
        setLoading(false);
      }, 1500);
      timers.current.push(timer);
    }
  };

  return (
    <div className="card-surface relative flex h-full flex-col overflow-hidden p-5 sm:p-7">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-bronze" />
      <div className="flex items-start gap-3.5">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-chip border border-line bg-recessed text-forest shadow-card">
          <BellRing className="h-5 w-5" />
        </div>
        <div>
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-bronze-ink">
            Lab 01 // Sonner
          </p>
          <h3 className="mt-1 font-serif text-[20px] font-bold leading-tight tracking-tight text-ink">
            Sonner 轻提示
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            点击按钮触发真实 Sonner Toast：支持堆叠、图标与加载态自动切换
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <button type="button" onClick={() => fire('success')} className="key-sm">
          <CircleCheck className="h-4 w-4 text-forest" />
          成功 Toast
        </button>
        <button type="button" onClick={() => fire('info')} className="key-sm">
          <Info className="h-4 w-4 text-ink" />
          信息 Toast
        </button>
        <button type="button" onClick={() => fire('loading')} className="key-sm">
          <LoaderCircle className={cn('h-4 w-4 text-bronze-ink', loading && 'animate-spin')} />
          加载 → 成功
        </button>
        <button type="button" onClick={() => fire('error')} className="key-sm">
          <CircleAlert className="h-4 w-4 text-bronze-ink" />
          错误 Toast
        </button>
      </div>

      <div className="code-surface relative mt-4 flex flex-1 flex-col overflow-hidden">
        <pre className="thin-scrollbar flex-1 whitespace-pre-wrap break-all p-3.5 pr-11 text-[11px] leading-relaxed">
          <code>{TOAST_CODE[last]}</code>
        </pre>
        <p className="border-t border-line px-3.5 py-2 font-mono text-[10px] text-muted">
          // 点击上方任意按钮，这里会实时显示对应的调用代码；Toast 会出现在屏幕右下角
        </p>
        <CopyButton
          text={TOAST_CODE[last]}
          label="Toast 示例代码"
          toastMessage="已复制 Toast 示例代码"
          className="absolute right-1.5 top-1.5"
        />
      </div>
    </div>
  );
}

/* ───────────────────────── Motion 弹簧物理 ───────────────────────── */

type MotionStatus = 'doing' | 'done';

interface MotionDemoCard {
  id: string;
  title: string;
  desc: string;
  status: MotionStatus;
  icon: LucideIcon;
  tone: 'forest' | 'bronze';
}

const MOTION_CARDS: MotionDemoCard[] = [
  {
    id: 'hero',
    title: '首屏 Hero 渐入',
    desc: '标题与导语分层入场，重点自然浮现',
    status: 'doing',
    icon: Sparkles,
    tone: 'forest',
  },
  {
    id: 'toast',
    title: 'Toast 堆叠反馈',
    desc: '进出场弹簧过渡，自动收起不打扰',
    status: 'done',
    icon: BellRing,
    tone: 'bronze',
  },
  {
    id: 'kanban',
    title: '看板拖拽让位',
    desc: '拖起放大，其余卡片自动平滑重排',
    status: 'doing',
    icon: GripVertical,
    tone: 'bronze',
  },
  {
    id: 'modal',
    title: '弹层共享过渡',
    desc: 'layoutId 让卡片无缝变身弹窗',
    status: 'done',
    icon: Layers,
    tone: 'forest',
  },
];

const MOTION_FILTERS = [
  { id: 'all', label: '全部' },
  { id: 'doing', label: '进行中' },
  { id: 'done', label: '已完成' },
] as const;

type MotionFilter = (typeof MOTION_FILTERS)[number]['id'];

const SPRING_TRANSITION = { type: 'spring' as const, stiffness: 320, damping: 22, mass: 0.8 };
const LINEAR_TRANSITION = { duration: 0.15, ease: 'linear' as const };

function MotionLab() {
  const [spring, setSpring] = useState(true);
  const [filter, setFilter] = useState<MotionFilter>('all');

  const visible = MOTION_CARDS.filter((card) => filter === 'all' || card.status === filter);
  const transition = spring ? SPRING_TRANSITION : LINEAR_TRANSITION;
  const codeLine = spring
    ? "transition={{ type: 'spring', stiffness: 320, damping: 22, mass: 0.8 }}"
    : "transition={{ duration: 0.15, ease: 'linear' }}";

  return (
    <div className="card-surface relative flex h-full flex-col overflow-hidden p-5 sm:p-7">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-bronze" />
      <div className="flex items-start gap-3.5">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-chip border border-line bg-recessed text-forest shadow-card">
          <Wand2 className="h-5 w-5" />
        </div>
        <div>
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-bronze-ink">
            Lab 02 // Motion
          </p>
          <h3 className="mt-1 font-serif text-[20px] font-bold leading-tight tracking-tight text-ink">
            Motion 弹簧物理卡片
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            悬停卡片、切换下方筛选查看重排动画；开关弹簧物理，感受两种手感的差别
          </p>
        </div>
      </div>

      {/* 社论标签页式筛选（青铜下划线滑动） */}
      <div className="mt-5 inline-flex w-fit items-center gap-1 border-b border-line">
        {MOTION_FILTERS.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={active}
              className={cn(
                'relative px-3.5 py-2 font-mono text-[10.5px] font-semibold transition-colors duration-300 ease-editorial active:translate-y-px',
                active ? 'text-ink' : 'text-muted hover:text-ink',
              )}
            >
              {active ? (
                <motion.span
                  layoutId="motion-filter-thumb"
                  className="absolute inset-x-1 bottom-[-1px] h-[2px] bg-bronze"
                  transition={{ type: 'spring', stiffness: 430, damping: 34, mass: 0.8 }}
                />
              ) : null}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-chip border border-line bg-recessed/70 px-4 py-3">
        <div>
          <p className="text-xs font-bold text-ink">弹簧物理 Spring</p>
          <p className="mt-0.5 font-mono text-[10px] text-muted">
            {spring ? 'stiffness 320 · damping 22 · mass 0.8' : 'duration 0.15s · linear'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={spring}
          aria-label="切换弹簧物理动效"
          onClick={() => setSpring((value) => !value)}
          className={cn(
            'relative h-6 w-11 shrink-0 rounded-chip border transition-colors duration-300 ease-editorial active:translate-y-px',
            spring ? 'border-forest bg-forest' : 'border-line-strong bg-line',
          )}
        >
          <span
            className={cn(
              'absolute left-[2px] top-1/2 h-[18px] w-[18px] -translate-y-1/2 rounded-chip bg-paper shadow-[0_1px_3px_rgba(0,0,0,0.3)] transition-transform duration-300 ease-editorial',
              spring ? 'translate-x-[20px]' : 'translate-x-0',
            )}
          />
        </button>
      </div>

      <div className="mt-4 flex-1">
        <motion.div layout transition={transition} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={spring ? { y: -6, scale: 1.03 } : { y: -2 }}
                  transition={transition}
                  className="group cursor-default rounded-card border border-line bg-surface p-3.5 shadow-card transition-shadow duration-300 ease-editorial hover:shadow-elev"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        'grid h-9 w-9 shrink-0 place-items-center rounded-chip border',
                        card.tone === 'forest'
                          ? 'border-forest bg-forest text-on-accent'
                          : 'border-bronze/50 bg-bronze/15 text-bronze-ink',
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold leading-tight text-ink">{card.title}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted">{card.desc}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="chip bg-recessed text-ink">
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          card.status === 'done' ? 'bg-forest' : 'bg-bronze',
                        )}
                      />
                      {card.status === 'done' ? '已完成' : '进行中'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-all duration-300 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="code-surface relative mt-4 overflow-hidden">
        <pre className="thin-scrollbar whitespace-pre-wrap break-all p-3.5 pr-11 text-[11px] leading-relaxed">
          <code>{codeLine}</code>
        </pre>
        <CopyButton
          text={codeLine}
          label="Motion 过渡参数"
          toastMessage="已复制 Motion 过渡参数"
          className="absolute right-1.5 top-1.5"
        />
      </div>
    </div>
  );
}

/* ───────────────────────── dnd-kit 工作流看板 ───────────────────────── */

interface WorkflowTask {
  id: string;
  label: string;
  done: boolean;
}

interface WorkflowColumn {
  id: StageId;
  title: string;
  tasks: WorkflowTask[];
}

const WORKFLOW_COLUMNS: WorkflowColumn[] = [
  {
    id: 'design',
    title: '审美与设计规范',
    tasks: [
      { id: 'design-1', label: '确定视觉方向与参考图', done: true },
      { id: 'design-2', label: '生成配色 / 字体 / 间距规范', done: true },
      { id: 'design-3', label: '产出 Design Token', done: false },
    ],
  },
  {
    id: 'foundation',
    title: '原型与组件搭建',
    tasks: [
      { id: 'foundation-1', label: '拆解页面版块与组件树', done: true },
      { id: 'foundation-2', label: '用 shadcn/ui 搭建基础组件', done: false },
      { id: 'foundation-3', label: '接通响应式与深浅色', done: false },
    ],
  },
  {
    id: 'motion',
    title: '微交互与动效',
    tasks: [
      { id: 'motion-1', label: '按钮与卡片弹簧反馈', done: false },
      { id: 'motion-2', label: 'Toast / 弹层过渡', done: false },
      { id: 'motion-3', label: '拖拽排序体验', done: false },
    ],
  },
  {
    id: 'verify',
    title: '预览与浏览器验收',
    tasks: [
      { id: 'verify-1', label: 'Storybook 状态检查', done: false },
      { id: 'verify-2', label: 'Playwright 截图验收', done: false },
      { id: 'verify-3', label: '修复溢出与错位', done: false },
    ],
  },
];

const DEFAULT_ORDER: StageId[] = WORKFLOW_COLUMNS.map((column) => column.id);
const KANBAN_STORAGE_KEY = 'uiux-kanban-order-v1';

function loadKanbanOrder(): StageId[] {
  if (typeof window === 'undefined') return DEFAULT_ORDER;
  try {
    const raw = window.localStorage.getItem(KANBAN_STORAGE_KEY);
    if (!raw) return DEFAULT_ORDER;
    const parsed: unknown = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.length === DEFAULT_ORDER.length &&
      DEFAULT_ORDER.every((id) => (parsed as unknown[]).includes(id))
    ) {
      return parsed as StageId[];
    }
  } catch {
    // 数据损坏时回退到默认顺序
  }
  return DEFAULT_ORDER;
}

function KanbanLab() {
  const [order, setOrder] = useState<StageId[]>(loadKanbanOrder);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const persist = (next: StageId[]) => {
    try {
      window.localStorage.setItem(KANBAN_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // 忽略隐私模式下的存储异常
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = order.indexOf(active.id as StageId);
    const newIndex = order.indexOf(over.id as StageId);
    if (oldIndex < 0 || newIndex < 0) return;
    const next = arrayMove(order, oldIndex, newIndex);
    setOrder(next);
    persist(next);
    const moved = WORKFLOW_COLUMNS.find((column) => column.id === active.id);
    toast.success('工作流顺序已更新', {
      id: 'kanban-order',
      description: `「${moved?.title ?? ''}」现在是第 ${newIndex + 1} 阶段`,
    });
  };

  const handleReset = () => {
    setOrder(DEFAULT_ORDER);
    persist(DEFAULT_ORDER);
    toast.info('已恢复默认阶段顺序', { id: 'kanban-order' });
  };

  const columns = order
    .map((id) => WORKFLOW_COLUMNS.find((column) => column.id === id))
    .filter((column): column is WorkflowColumn => Boolean(column));

  return (
    <div className="card-surface relative overflow-hidden p-5 sm:p-7">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-bronze" />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-chip border border-line bg-recessed text-forest shadow-card">
            <GripVertical className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-bronze-ink">
              Lab 03 // dnd-kit
            </p>
            <h3 className="mt-1 font-serif text-[20px] font-bold leading-tight tracking-tight text-ink">
              dnd-kit 工作流看板
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              按住每个阶段左上角的拖拽手柄，重排你的 AI 前端四阶段工作流
            </p>
          </div>
        </div>
        <button type="button" onClick={handleReset} className="key-sm">
          <RotateCcw className="h-3.5 w-3.5" />
          恢复默认顺序
        </button>
      </div>

      <div className="mt-5">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={order} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
              {columns.map((column, index) => (
                <SortableStageColumn key={column.id} column={column} index={index} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      <p className="mt-4 font-mono text-[10px] leading-relaxed text-muted">
        支持鼠标与触屏拖拽；也支持键盘：
        <kbd className="mx-1 rounded-chip border border-line bg-recessed px-1.5 py-0.5 font-mono text-[10px] text-ink">
          Tab
        </kbd>
        聚焦手柄 →
        <kbd className="mx-1 rounded-chip border border-line bg-recessed px-1.5 py-0.5 font-mono text-[10px] text-ink">
          空格
        </kbd>
        拿起 → 方向键移动 →
        <kbd className="mx-1 rounded-chip border border-line bg-recessed px-1.5 py-0.5 font-mono text-[10px] text-ink">
          空格
        </kbd>
        放下。顺序会自动保存在本机。
      </p>
    </div>
  );
}

function SortableStageColumn({ column, index }: { column: WorkflowColumn; index: number }) {
  const stage = STAGE_MAP[column.id];
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: column.id,
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        'relative flex flex-col rounded-card border border-line bg-surface p-4 shadow-card transition-shadow duration-300 ease-editorial',
        isDragging && 'z-30 border-forest/70 shadow-elev-lg ring-2 ring-forest/20',
      )}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`拖拽重排：${column.title}（按空格拿起，方向键移动，空格放下）`}
          className="icon-btn h-8 w-8 shrink-0 cursor-grab touch-none active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-chip border border-line bg-recessed font-serif text-[15px] italic leading-none text-bronze-ink">
          {ROMAN[stage.index - 1]}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold leading-tight text-ink">{column.title}</p>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
            Stage 0{stage.index} · 当前第 {index + 1} 阶段
          </p>
        </div>
      </div>

      <ul className="mt-3.5 space-y-2">
        {column.tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-start gap-2 rounded-card border border-line bg-recessed/60 px-2.5 py-2 text-[11.5px] leading-snug"
          >
            <CircleCheck
              className={cn(
                'mt-px h-3.5 w-3.5 shrink-0',
                task.done ? 'text-forest' : 'text-muted/40',
              )}
            />
            <span className={task.done ? 'text-muted line-through' : 'text-ink'}>{task.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
