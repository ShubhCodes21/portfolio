"use client";

export default function LineNumbers({ count, startFrom = 1 }: { count: number; startFrom?: number }) {
  return (
    <div className="select-none text-right pr-4 text-text-muted text-sm border-r border-border mr-4 shrink-0" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="leading-[1.6]">
          {startFrom + i}
        </div>
      ))}
    </div>
  );
}
