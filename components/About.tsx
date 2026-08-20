import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <section id="about" aria-label="About" className="gutter py-13 lg:py-21">
      <div className="grid gap-7 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:gap-15">
        <ScrollReveal>
          <h2 className="m-0 font-display text-[clamp(34px,5.4vw,76px)] uppercase leading-[0.9] text-ink">
            About
          </h2>
        </ScrollReveal>

        <div>
          <ScrollReveal delay={90}>
            <p className="m-0 mb-5 max-w-[34ch] text-[clamp(19px,2vw,26px)] font-medium leading-[1.38] text-ink">
              I&apos;m a digital leader focused on executing complex programs at
              scale.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={180}>
            <p className="m-0 mb-[18px] max-w-[66ch] text-[16px] leading-[1.72] text-ink-soft">
              I&apos;ve led high-visibility national campaigns across North
              America, working across product, engineering, and operations to
              deliver under real-world constraints.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={270}>
            <p className="m-0 max-w-[66ch] text-[16px] leading-[1.72] text-ink-soft">
              I&apos;m now focused on the organizational side of AI: how systems
              should fit existing workflows, and how teams adapt as adoption
              lands.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
