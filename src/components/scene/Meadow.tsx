import { Frond, type Kind } from "./Frond";

// the left half of the row, back to front: where each foot stands on a 1440-wide ground, how big, how far it leans.
// Tall at the edge, low towards the middle, where the block above ends. The right half is its mirror
const HALF: { kind: Kind; fill: string; foot: number; size: number; lean: number }[] = [
  { kind: "broad", fill: "#C5D2BF", foot: 152, size: 1.5, lean: 10 },
  { kind: "sprig", fill: "#A9BCA1", foot: 88, size: 1.9, lean: -5 },
  { kind: "grass", fill: "#8CA688", foot: 44, size: 1.1, lean: -8 },
  { kind: "sprig", fill: "#8CA688", foot: 198, size: 1, lean: 12 },
  { kind: "grass", fill: "#A9BCA1", foot: 252, size: 0.8, lean: 6 },
  { kind: "broad", fill: "#C5D2BF", foot: 306, size: 0.75, lean: -8 },
  { kind: "sprig", fill: "#8CA688", foot: 356, size: 0.6, lean: 8 },
  { kind: "grass", fill: "#8CA688", foot: 410, size: 0.55, lean: -6 },
  { kind: "sprig", fill: "#A9BCA1", foot: 462, size: 0.5, lean: 10 },
  { kind: "grass", fill: "#A9BCA1", foot: 516, size: 0.45, lean: 4 },
  { kind: "broad", fill: "#C5D2BF", foot: 566, size: 0.42, lean: -10 },
  { kind: "grass", fill: "#8CA688", foot: 618, size: 0.42, lean: -4 },
  { kind: "sprig", fill: "#8CA688", foot: 668, size: 0.38, lean: 6 },
  { kind: "grass", fill: "#A9BCA1", foot: 708, size: 0.4, lean: 2 },
];
// Sofia's flowers among them: where each stands and how big
const FLOWERS = [
  { x: 204, y: 152, size: 1 },
  { x: 468, y: 248, size: 0.62 },
];

function Half() {
  return (
    <>
      {HALF.map((plant) => (
        <g
          key={plant.foot}
          transform={`translate(${plant.foot - 60 * plant.size} ${340 - 160 * plant.size}) scale(${plant.size}) rotate(${plant.lean} 60 160)`}
          fill={plant.fill}
          style={{ color: plant.fill }}
        >
          <g className="story-grow">
            <Frond kind={plant.kind} />
          </g>
        </g>
      ))}
      {FLOWERS.map((flower) => (
        <g key={flower.x} transform={`translate(${flower.x} ${flower.y}) scale(${flower.size})`} fill="#F5EFE9" stroke="#7A6193" strokeWidth="2.2">
          <g className="story-grow">
            {[0, 60, 120, 180, 240, 300].map((turn) => (
              <ellipse key={turn} cx="0" cy="-15" rx="7" ry="14" transform={`rotate(${turn})`} />
            ))}
            <circle r="4" fill="#7A6193" stroke="none" />
          </g>
        </g>
      ))}
    </>
  );
}

/**
 * A row of the garden's plants across the foot of a page's last block, the same on both sides of the middle: the
 * floor the page ends on, with the footer right under it (owner, 2026-12-04). The caller places it at the bottom
 * of its block and a little lower, so the feet go behind the footer's rounded top. Under a stop of `StoryArrival`
 * it is given `story-plants entra` and each plant grows from its foot. Decoration
 */
export function Meadow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 340" className={`pointer-events-none ${className}`}>
      <Half />
      <g transform="translate(1440 0) scale(-1 1)">
        <Half />
      </g>
    </svg>
  );
}
