import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="reveal mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow mb-3 text-rose">{eyebrow}</p>
        <h2 className="max-w-xl font-serif text-5xl leading-[0.95] tracking-tight md:text-6xl">{title}</h2>
      </div>
      {aside ? <p className="max-w-sm text-sm text-ink-soft md:text-right">{aside}</p> : null}
    </div>
  );
}

export function Dot({ className = "bg-rose" }: { className?: string }) {
  return <span aria-hidden className={`inline-block size-1.5 rounded-full ${className}`} />;
}
