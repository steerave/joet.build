import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";

interface Props {
  data: CaseStudy;
  index: number;
}

/**
 * A full-width slab. Copy and diagram swap sides on alternate rows.
 *
 * The hover band is pulled wider than the text with matching padding and
 * negative margin, so highlighting a row never puts the copy flush against
 * the edge of the highlight.
 */
export default function CaseStudyListItem({ data, index }: Props) {
  const flipped = index % 2 === 1;

  // DOM order is always copy first, which is what a phone and a screen reader
  // want. On wide screens the flipped row swaps the visual order instead.
  const copy = (
    <div className={flipped ? "lg:order-2" : undefined}>
      <div className="font-display text-[clamp(30px,3.6vw,52px)] leading-none text-accent">
        {String(index + 1).padStart(2, "0")}
      </div>
      <h3 className="mt-3.5 max-w-[20ch] text-balance font-display text-[clamp(24px,3.1vw,46px)] leading-[1.02] text-ink">
        {data.title}
      </h3>
      <p className="mt-[18px] max-w-[54ch] text-[16px] leading-[1.6] text-ink-soft">
        {data.summary}
      </p>
      <p className="label mt-5 text-ink-soft">{data.kicker}</p>
    </div>
  );

  const diagram = (
    <Image
      src={data.diagram}
      alt={data.diagramAlt}
      width={880}
      height={495}
      className="block h-auto w-full"
    />
  );

  return (
    <Link
      href={`/work/${data.slug}`}
      className="block border-t-[3px] border-ink px-4 -mx-4 transition-colors duration-200 first:border-t-0 hover:bg-bone-2 focus-visible:bg-bone-2 sm:px-6 sm:-mx-6 lg:px-7 lg:-mx-7"
    >
      <div
        className={`grid items-center gap-6 py-9 sm:gap-10 lg:gap-14 lg:py-16 ${
          flipped
            ? "lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)]"
            : "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)]"
        }`}
      >
        {copy}
        {diagram}
      </div>
    </Link>
  );
}
