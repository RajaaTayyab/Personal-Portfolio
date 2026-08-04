export function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mb-14">
      <div className="font-mono text-xs text-accent uppercase tracking-[2px] mb-4 flex items-center gap-2.5">
        <span className="w-5 h-px bg-accent" />
        {eyebrow}
      </div>
      <h2 className="font-head text-[clamp(28px,4vw,42px)] font-semibold tracking-tight mb-3">
        {title}
      </h2>
      {sub && <p className="text-muted text-base max-w-xl">{sub}</p>}
    </div>
  );
}
