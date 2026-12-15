import { cn } from '@/lib/utils';

interface ExamTagsProps {
  tags?: string[];
}

const TAG_STYLES: Record<string, { label: string; className: string }> = {
  'sessional-1': {
    label: 'Sessional 1',
    className: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  },
  'sessional-2': {
    label: 'Sessional 2',
    className: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  },
  'end-sem': {
    label: 'End Sem',
    className: 'bg-red-500/15 text-red-400 border-red-500/30',
  },
};

export function ExamTags({ tags }: ExamTagsProps) {
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {tags.map((tag) => {
        const config = TAG_STYLES[tag] ?? {
          label: tag,
          className: 'bg-white/10 text-[var(--text-secondary)] border-white/15',
        };
        return (
          <span
            key={tag}
            className={cn(
              'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide',
              config.className
            )}
          >
            {config.label}
          </span>
        );
      })}
    </div>
  );
}
