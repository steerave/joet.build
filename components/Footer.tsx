export default function Footer() {
  return (
    <footer className="gutter label flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t-[3px] border-ink py-6 tracking-[0.14em] text-ink-soft">
      <span>&copy; 2026 Sarun Teeravechyan</span>
      <nav aria-label="Elsewhere" className="flex flex-wrap gap-x-6 gap-y-2">
        <a
          href="https://www.linkedin.com/in/sarun-teeravechyan/"
          target="_blank"
          rel="noopener noreferrer"
          className="py-1 transition-colors hover:text-accent"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/steerave"
          target="_blank"
          rel="noopener noreferrer"
          className="py-1 transition-colors hover:text-accent"
        >
          GitHub
        </a>
        <a
          href="mailto:steerave@gmail.com"
          className="py-1 transition-colors hover:text-accent"
        >
          Email
        </a>
      </nav>
    </footer>
  );
}
