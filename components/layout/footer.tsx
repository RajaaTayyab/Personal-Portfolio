export function Footer() {
  return (
    <footer className="border-t border-line py-10 text-meta text-muted">
      <div className="mx-auto flex max-w-wrap flex-wrap justify-between gap-4 px-6">
        <span>© {new Date().getFullYear()} Tayyab Ahmed Janjua · Islamabad, Pakistan</span>
        <a href="#top" className="link">Back to top ↑</a>
      </div>
    </footer>
  );
}
