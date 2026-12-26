export function StoryChapterMarker({
  number,
  title,
  tone = 'paper',
}: {
  number: string;
  title: string;
  tone?: 'paper' | 'slate';
}) {
  const isSlate = tone === 'slate';

  return (
    <div
      className={`mb-5 flex items-center gap-3 font-mono text-[11px] ${
        isSlate ? 'text-paper/75' : 'text-ink-muted'
      }`}
    >
      <span
        className={`inline-flex h-8 min-w-9 items-center justify-center border px-2 tabular-nums ${
          isSlate
            ? 'border-slate-edge bg-slate-panel text-paper'
            : 'border-paper-line bg-paper-card text-reject'
        }`}
      >
        {number.padStart(2, '0')}
      </span>
      <span className="shrink-0">{title}</span>
      <span
        className={`h-px flex-1 ${isSlate ? 'bg-slate-edge' : 'bg-paper-line'}`}
        aria-hidden="true"
      />
    </div>
  );
}
