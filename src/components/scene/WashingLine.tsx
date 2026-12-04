// The washing line of the postnatal page, the motif that is its own: what hangs from it, hangs by two pegs
const ROPE = "text-verde/45";
// where the tall stem of a side plant stands, from the block's edge: the line is tied there
const STEM = "calc(clamp(9rem,17vw,15rem)*0.36)";
// the small leaves of the garden that have climbed onto the line from each plant, on the stretch between the
// knot and the first peg: where, turned how, which green
const CLIMBERS = [
  { x: 13, y: 2, turn: -30, fill: "#8CA688" },
  { x: 25, y: 4, turn: 205, fill: "#A9BCA1" },
];

/** one end of the line: its knot round the plant's stem, a loose end, and the leaves that climbed onto it */
function Tie({ className }: { className: string }) {
  return (
    <svg viewBox="-12 -16 110 40" className={`absolute -top-[10px] h-10 w-[110px] overflow-visible ${className}`}>
      <g className={`story-grow ${ROPE}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <ellipse cx="0" cy="-1" rx="7" ry="3.2" />
        <ellipse cx="0" cy="2.5" rx="7" ry="3.2" />
        <path d="M3 5 C 7 10 4 15 8 20" />
      </g>
      {CLIMBERS.map((leaf) => (
        <g key={leaf.x} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.turn})`} fill={leaf.fill}>
          <path className="story-grow" d="M0 0 C -7 -5 -7 -15 0 -21 C 7 -15 7 -5 0 0 Z" />
        </g>
      ))}
    </svg>
  );
}

/** the washing line the boxes hang from: the page after the birth has one by its house, with the baby's clothes.
 *  It is what tells this stop from the prenatal one, whose boxes are hills. `tied`: strung between the two side
 *  plants, knotted to their stems and sagging between them, with a few of their leaves on it (owner, 2026-12-04:
 *  it had to belong with the flowers). Otherwise a plain line across, for a box on its own. `inset`: how far in
 *  from each side the plants' stems stand, when they are not the side plants; a tied line's `className` places
 *  it, in place of standing just above its block. A tied line arrives with its stop (StoryArrival): the rope is
 *  in two halves, each pulled out from its knot to the middle (owner, 2026-12-04: the line was there from the
 *  start while everything round it arrived). Each half is its own drawing and none is mirrored: GSAP reads a
 *  mirrored element as turned half round */
export function Line({ className = "", tied = false, inset = STEM }: { className?: string; tied?: boolean; inset?: string }) {
  if (!tied) {
    return (
      <svg viewBox="0 0 1200 16" preserveAspectRatio="none" className={`pointer-events-none absolute h-4 overflow-visible ${ROPE} ${className}`} aria-hidden="true">
        <path d="M0 5 C 200 9 400 9 600 7 S 1000 9 1200 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }
  return (
    <div className={`story-plants entra pointer-events-none absolute h-[26px] ${className || "-top-[26px]"}`} style={{ left: inset, right: inset }} aria-hidden="true">
      <svg viewBox="0 0 600 26" preserveAspectRatio="none" className={`story-pull absolute inset-y-0 left-0 h-full w-1/2 origin-left overflow-visible ${ROPE}`}>
        <path d="M0 6 C 150 16 400 20 600 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg viewBox="600 0 600 26" preserveAspectRatio="none" className={`story-pull absolute inset-y-0 right-0 h-full w-1/2 origin-right overflow-visible ${ROPE}`}>
        <path d="M1200 6 C 1050 16 800 20 600 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <Tie className="-left-3" />
      <Tie className="-right-3 -scale-x-100" />
    </div>
  );
}

/** the two pegs that hold a box on the line. They stand a third in from each side: nearer the corner, the outer
 *  box's peg stood on the knot that ties the line to the plant and read as one peg too many (owner, 2026-12-04) */
export function Pegs() {
  return (
    <>
      <span className="absolute -top-[1.4rem] left-[34%] h-7 w-[0.45rem] rounded-[0.15rem] bg-[#CBB8A2]" aria-hidden="true" />
      <span className="absolute -top-[1.4rem] right-[34%] h-7 w-[0.45rem] rounded-[0.15rem] bg-[#CBB8A2]" aria-hidden="true" />
    </>
  );
}
