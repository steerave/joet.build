import ScrollReveal from "./ScrollReveal";

export default function CTA() {
  return (
    <section
      id="connect"
      aria-label="Connect"
      className="on-ink bg-ink py-13 text-on-ink lg:py-23"
    >
      <div className="gutter">
        <ScrollReveal>
          <h2 className="m-0 -ml-[0.05em] font-display text-[clamp(64px,15vw,240px)] uppercase leading-[0.8] tracking-[-0.055em]">
            Connect
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={90}>
          <p className="mt-7 max-w-[54ch] text-[17px] leading-[1.6] text-on-ink-soft">
            Always glad to talk about digital leadership, large-program
            execution, and how AI lands inside organizational delivery.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={180}>
          <div className="mt-8 flex flex-wrap gap-[10px]">
            <a
              className="btn btn-solid"
              href="https://www.linkedin.com/in/sarun-teeravechyan/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a className="btn btn-ghost" href="mailto:steerave@gmail.com">
              Email
            </a>
            <a
              className="btn btn-ghost"
              href="/Joe_Teeravechyan_Resume.pdf"
              target="_blank"
              rel="noopener"
            >
              Download CV
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
