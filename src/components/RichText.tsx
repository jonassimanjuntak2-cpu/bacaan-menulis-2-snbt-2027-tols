import type { FormattedSegment } from '../types/quiz';

interface SegmentListProps {
  segments: FormattedSegment[];
}

export function SegmentList({ segments }: SegmentListProps) {
  return (
    <>
      {segments.map((seg, i) => {
        if (seg.blank) {
          return (
            <span
              key={i}
              className="mx-1 inline-flex min-w-[3.2rem] items-center justify-center rounded-md border border-dashed border-sky-400/70 bg-sky-500/10 px-2 py-0.5 font-mono text-[0.9em] font-medium text-sky-300"
              aria-label="bagian rumpang"
            >
              [...]
            </span>
          );
        }
        if (seg.bold && seg.italic) {
          return (
            <strong key={i} className="font-bold italic text-amber-200">
              {seg.text}
            </strong>
          );
        }
        if (seg.bold) {
          return (
            <strong
              key={i}
              className="rounded bg-amber-400/12 px-1 py-0.5 font-bold text-amber-200 ring-1 ring-amber-400/25"
            >
              {seg.text}
            </strong>
          );
        }
        if (seg.italic) {
          return (
            <em key={i} className="italic text-sky-100">
              {seg.text}
            </em>
          );
        }
        return <span key={i}>{seg.text}</span>;
      })}
    </>
  );
}

/**
 * Safely renders inline *italic* markup inside question prompts without HTML injection.
 */
export function InlineItalicText({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={idx} className="italic text-sky-200">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}
