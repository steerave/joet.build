import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    tag: "Python · LLM · Automation",
    title: "AI Automated Search Pipeline",
    description:
      "Automated data pipeline: web scraping, LLM-based scoring with feedback loops, Google Sheets integration, scheduled email digests.",
    href: "https://github.com/steerave",
  },
  {
    tag: "TypeScript · NLP · CLI",
    title: "AI-Powered Task Manager",
    description:
      "CLI task manager with natural language parsing, Obsidian vault integration, iCloud calendar sync, two-way checkbox reconciliation.",
    href: "https://github.com/steerave",
  },
  {
    tag: "Python · OCR · Pipeline",
    title: "Rental Tax Pipeline",
    description:
      "End-to-end document processing pipeline: PDF ingestion with OCR, vendor classification with cross-year learning, human-in-the-loop review, template-driven Excel output.",
    href: "https://github.com/steerave",
  },
];

export default function AIProjects() {
  return (
    <section
      id="studies"
      aria-label="Personal studies"
      className="bg-bone-2 py-12 lg:py-20"
    >
      <div className="gutter">
        <ScrollReveal>
          <p className="label m-0 text-ink-soft">
            Personal studies &middot; built on my own time
          </p>
        </ScrollReveal>

        <div className="mt-7 grid gap-6 sm:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] sm:gap-8 lg:gap-11">
          {projects.map(({ tag, title, description, href }, i) => (
            <ScrollReveal key={title} delay={(i + 1) * 90}>
              <article className="border-t-[3px] border-ink pt-[18px]">
                <p className="label m-0 text-ink-soft">{tag}</p>
                <h3 className="mb-2.5 mt-3 font-display text-[22px] tracking-[-0.035em] text-ink">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {title}
                  </a>
                </h3>
                <p className="m-0 text-[14px] leading-[1.65] text-ink-soft">
                  {description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={360}>
          <p className="mt-9 max-w-[64ch] text-[13px] text-ink-soft">
            These are personal builds, not client work. They keep me close to
            how the tools actually behave; the work I want to lead next is the
            organizational change around them.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
