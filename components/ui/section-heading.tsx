export function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div data-reveal className="mb-14 grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:items-end">
      <h2 className="text-title font-bold">{title}</h2>
      {sub && <p className="max-w-[52ch] text-lead text-muted">{sub}</p>}
    </div>
  );
}
