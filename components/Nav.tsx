import Link from "next/link";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#studies", label: "Studies" },
  { href: "/#about", label: "About" },
];

export default function Nav() {
  return (
    <header className="gutter flex flex-wrap items-center justify-between gap-x-7 gap-y-3 py-5">
      <Link
        href="/"
        className="font-display text-[18px] leading-none text-ink transition-colors hover:text-accent"
      >
        Sarun Teeravechyan
      </Link>

      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6 lg:gap-x-[30px]"
      >
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="py-2 text-[14px] font-medium text-ink transition-colors hover:text-accent"
          >
            {label}
          </a>
        ))}
        <a
          href="/Joe_Teeravechyan_Resume.pdf"
          target="_blank"
          rel="noopener"
          className="py-2 text-[14px] font-medium text-ink transition-colors hover:text-accent"
        >
          Curriculum Vitae
        </a>
      </nav>
    </header>
  );
}
