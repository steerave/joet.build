import ScrollReveal from "./ScrollReveal";

const stats = [
  { value: "20+", label: "Years leading digital execution" },
  { value: "30+", label: "National-scale programs delivered" },
  { value: "10M+", label: "Users supported in live systems" },
];

/** Each figure steps down from the one before it, so the row reads as a
 *  composed group rather than three equal cells. */
const step = ["", "lg:mt-[clamp(14px,2vw,32px)]", "lg:mt-[clamp(28px,4vw,64px)]"];

export default function CredibilityStrip() {
  return (
    <section
      aria-label="Track record"
      className="bg-ink pb-16 pt-11 text-on-ink lg:pb-24 lg:pt-[76px]"
    >
      <div className="gutter">
        <ScrollReveal>
          <p className="label m-0 text-on-ink-soft">Track record</p>
        </ScrollReveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-3 lg:gap-0">
          {stats.map(({ value, label }, i) => (
            <ScrollReveal key={label} delay={i * 90} className={step[i]}>
              <div
                className={`font-display -ml-[0.05em] text-[clamp(64px,12vw,176px)] leading-[0.78] tracking-[-0.06em] ${
                  i === 2 ? "text-accent-on-ink" : ""
                }`}
              >
                {value}
              </div>
              <div className="mt-3.5 max-w-[24ch] text-[15px] leading-[1.45] text-on-ink-soft">
                {label}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
