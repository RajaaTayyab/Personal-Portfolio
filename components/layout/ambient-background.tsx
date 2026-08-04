export function AmbientBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute w-[600px] h-[600px] rounded-full bg-accent blur-[120px] opacity-35 -top-52 -left-24" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-accent-2 blur-[120px] opacity-25 top-52 -right-36" />
    </div>
  );
}
