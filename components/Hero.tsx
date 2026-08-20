import Image from "next/image";

const credentials = [
  { text: "20+ Years leading digital execution", accent: false },
  { text: "30+ National-scale programs delivered", accent: false },
  { text: "10M+ Users supported in live systems", accent: true },
  { text: "North America", accent: false },
];

function Band({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="m-0 flex list-none items-center p-0">
      {credentials.map(({ text, accent }) => (
        <li
          key={text}
          className={`label flex items-center whitespace-nowrap text-[13px] tracking-[0.2em] ${
            accent ? "text-accent-on-ink" : ""
          }`}
        >
          {text}
          <span aria-hidden="true" className="mx-7 opacity-60 lg:mx-14">
            &middot;
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction">
      {/* Headline. 11vw keeps the line inside the margins at every width, so it
          aligns left with the rest of the page rather than being cropped. */}
      <div className="gutter relative overflow-hidden pb-4 pt-8 sm:pb-5 sm:pt-11 lg:pb-7 lg:pt-13">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-10%] right-0 hidden w-2/5 opacity-[0.16] lg:block"
        >
          <Image
            src="/diagrams/03-demand-mark.svg"
            alt=""
            width={160}
            height={120}
            className="h-auto w-full"
            priority
          />
        </div>

        <h1 className="hero-animate-1 relative m-0 font-display text-[clamp(40px,12.5vw,96px)] uppercase leading-[0.84] lg:whitespace-nowrap lg:text-[max(40px,11vw)]">
          National Scale
        </h1>
      </div>

      {/* Credential band, full bleed. */}
      <div className="hero-animate-2 overflow-hidden bg-ink py-[15px] text-on-ink">
        <div className="band-track">
          <Band />
          <Band hidden />
        </div>
      </div>

      <div className="gutter hero-animate-3 grid items-end gap-6 pb-11 pt-7 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(240px,auto)] lg:gap-14 lg:pb-20 lg:pt-11">
        <p className="m-0 max-w-[46ch] text-[clamp(16px,1.5vw,19px)] leading-[1.5] text-ink-soft">
          I lead complex digital programs at national scale. Twenty years
          delivering high-visibility programs across North America.
        </p>
        <div className="flex flex-wrap gap-[10px]">
          <a className="btn btn-solid" href="#work">
            Selected Work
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
      </div>
    </section>
  );
}
