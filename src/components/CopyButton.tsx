import { useEffect, useRef, useState } from 'react';
import { Check, ClipboardCopy, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { cn, copyText } from '../lib/utils';

interface CopyButtonProps {
  text: string;
  /** 无障碍标签，例如「UI UX Pro Max 安装命令」 */
  label: string;
  toastMessage?: string;
  toastDescription?: string;
  variant?: 'icon' | 'pill' | 'primary';
  className?: string;
}

export function CopyButton({
  text,
  label,
  toastMessage,
  toastDescription,
  variant = 'icon',
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    const ok = await copyText(text);
    if (!ok) {
      toast.error('复制失败', { description: '请手动选中文本复制' });
      return;
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
    toast.success(toastMessage ?? '已复制', { description: toastDescription });
  };

  if (variant === 'primary') {
    return (
      <button type="button" onClick={handleCopy} className={cn('btn-primary w-full', className)}>
        {copied ? <Check className="h-4 w-4" /> : <ClipboardCopy className="h-4 w-4" />}
        {copied ? '已复制，去粘贴吧' : '一键复制 AI Coding Prompt'}
      </button>
    );
  }

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`复制${label}`}
        title={`复制${label}`}
        className={cn(
          'key-sm px-3 py-1.5 font-mono text-[10.5px]',
          className,
        )}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-ok" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
        {copied ? '已复制' : '复制'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`复制${label}`}
      title={`复制${label}`}
      className={cn('icon-btn h-7 w-7', className)}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-ok" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  );
}
