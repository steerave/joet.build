import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import type { CaseStudy } from "@/lib/case-studies";

export default function CaseStudyDetail({ data }: { data: CaseStudy }) {
  return (
    <article className="gutter pb-16 pt-8 lg:pb-24">
      <Link
        href="/#work"
        className="label inline-flex items-center gap-2 py-2 text-ink-soft transition-colors hover:text-accent"
      >
        <span aria-hidden="true">&larr;</span>
        Back to Selected Work
      </Link>

      <header className="mt-8">
        <p className="label m-0 text-accent">{data.kicker}</p>
        {/* The ch limit belongs on the heading, not the header: ch resolves
            against the element's own font-size, so on the wrapper it would
            measure in body text and crush the title to one word per line. */}
        <h1 className="mt-4 max-w-[15ch] text-balance font-display text-[clamp(32px,5.2vw,72px)] leading-[0.98] text-ink">
          {data.title}
        </h1>
      </header>

      <p className="mt-7 max-w-[62ch] text-[clamp(17px,1.5vw,20px)] leading-[1.6] text-ink-soft">
        {data.overview}
      </p>

      {/* The diagram is the hero. It shows the mechanic the study is about. */}
      <ScrollReveal>
        <figure className="mt-10 border-t-[3px] border-ink pt-8 lg:mt-14">
          <Image
            src={data.diagram}
            alt={data.diagramAlt}
            width={880}
            height={495}
            priority
            sizes="(min-width: 1024px) 900px, 100vw"
            className="mx-auto block h-auto w-full max-w-[900px]"
          />
        </figure>
      </ScrollReveal>

      <div className="mt-12 grid gap-9 lg:mt-20 lg:grid-cols-2 lg:gap-14">
        <ScrollReveal>
          <h2 className="label m-0 border-t-[3px] border-ink pt-4 text-ink-soft">
            Challenge
          </h2>
          <ul className="mt-5 list-none space-y-3.5 p-0">
            {data.challenge.map((item) => (
              <li
                key={item}
                className="max-w-[54ch] text-[15px] leading-[1.6] text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={90}>
          <h2 className="label m-0 border-t-[3px] border-ink pt-4 text-ink-soft">
            What I did
          </h2>
          <ul className="mt-5 list-none space-y-3.5 p-0">
            {data.whatIDid.map((item) => (
              <li
                key={item}
                className="max-w-[54ch] text-[15px] leading-[1.6] text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <section
          aria-label="Impact"
          className="mt-12 bg-ink px-6 py-9 text-on-ink lg:mt-20 lg:px-11 lg:py-12"
        >
          <h2 className="label m-0 text-accent-on-ink">Impact</h2>
          <ul className="mt-6 grid list-none gap-4 p-0 md:grid-cols-2 md:gap-x-11">
            {data.impact.map((item) => (
              <li key={item} className="text-[16px] leading-[1.55]">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <blockquote className="mt-12 border-t-[3px] border-ink pt-7 lg:mt-20">
          <p className="m-0 max-w-[22ch] text-pretty font-display text-[clamp(24px,3.6vw,48px)] font-semibold leading-[1.06] text-ink">
            {data.insight}
          </p>
        </blockquote>
      </ScrollReveal>

      <p className="label mt-10 text-ink-soft">
        Additional details available upon request
      </p>
    </article>
  );
}
