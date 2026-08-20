import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CredibilityStrip from "@/components/CredibilityStrip";
import CaseStudyListItem from "@/components/CaseStudyListItem";
import ScrollReveal from "@/components/ScrollReveal";
import AIProjects from "@/components/AIProjects";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { caseStudies } from "@/lib/case-studies";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <CredibilityStrip />

        <section
          id="work"
          aria-label="Selected work"
          className="gutter pb-4 pt-12 lg:pt-20"
        >
          <ScrollReveal>
            <p className="label m-0 mb-6 text-ink-soft">
              Selected work &middot; de-identified
            </p>
          </ScrollReveal>

          {caseStudies.map((cs, i) => (
            <CaseStudyListItem key={cs.slug} data={cs} index={i} />
          ))}
        </section>

        <section aria-label="Insight" className="gutter py-12 lg:py-20">
          <ScrollReveal>
            <blockquote className="m-0 border-t-[3px] border-ink pt-7">
              <p className="m-0 max-w-[20ch] text-pretty font-display text-[clamp(26px,4.4vw,62px)] font-semibold leading-[1.04] text-ink">
                Execution at scale is defined by how effectively teams adapt
                when real-world demand exceeds expectations.
              </p>
              <cite className="label mt-6 block not-italic text-ink-soft">
                Entry 03 &middot; Live promotion
              </cite>
            </blockquote>
          </ScrollReveal>
        </section>

        <AIProjects />
        <About />
      </main>
      <CTA />
      <Footer />
    </>
  );
}
