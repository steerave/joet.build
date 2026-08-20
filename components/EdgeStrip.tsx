/**
 * The signature vertical bar of the Marquee direction.
 *
 * On wide screens it is fixed to the left edge with the text rotated. Below
 * that it becomes a normal horizontal bar at the top of the page rather than
 * disappearing, so the line reaches everyone, including screen readers.
 */
export default function EdgeStrip() {
  return (
    // Explicit padding rather than the .gutter utility: .gutter and lg:p-0 are
    // both single-class selectors, so which one wins is source-order luck, and
    // border-box then floors the strip at its padding width.
    <div className="label bg-ink px-5 py-[10px] text-on-ink sm:px-8 lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:grid lg:w-11 lg:place-items-center lg:px-0 lg:py-0">
      <span className="tracking-[0.18em] lg:whitespace-nowrap lg:rotate-180 lg:tracking-[0.34em] lg:[writing-mode:vertical-rl]">
        Senior Director of Digital Delivery &middot; North America
      </span>
    </div>
  );
}
