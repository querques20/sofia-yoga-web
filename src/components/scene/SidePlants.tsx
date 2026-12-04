import { Frond, type Kind } from "./Frond";

// the plants of one cluster, back to front: where its foot stands across the drawing, how big, how far it leans
// `fill`: its green on the page; `dark`: its green on the dark card, a little lighter than the card
const PLANTS: { kind: Kind; fill: string; dark: string; foot: number; size: number; lean: number }[] = [
  { kind: "broad", fill: "#C5D2BF", dark: "#44554A", foot: 196, size: 1.5, lean: 12 },
  { kind: "sprig", fill: "#A9BCA1", dark: "#526757", foot: 112, size: 2, lean: -5 },
  { kind: "grass", fill: "#8CA688", dark: "#5F7864", foot: 56, size: 1.15, lean: -8 },
  { kind: "sprig", fill: "#8CA688", dark: "#5F7864", foot: 236, size: 1.05, lean: 14 },
];

/**
 * A few plants of the opening's garden standing at one side of a block, with Sofia's flower among them (owner,
 * 2026-12-04: something drawn at the left and at the right, of «Is it for me?» first, then inside the dark card).
 * The caller places it and mirrors the other side. Under a `StoryStop` it is given `story-plants entra` and each
 * plant grows from its foot when the stop arrives (`story-grow`, StoryArrival). Decoration
 */
export function SidePlants({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 340" className={`pointer-events-none overflow-visible ${className}`}>
      {PLANTS.map((plant) => (
        <g
          key={plant.foot}
          transform={`translate(${plant.foot - 60 * plant.size} ${340 - 160 * plant.size}) scale(${plant.size}) rotate(${plant.lean} 60 160)`}
          fill={dark ? plant.dark : plant.fill}
          style={{ color: dark ? plant.dark : plant.fill }}
        >
          <g className="story-grow">
            <Frond kind={plant.kind} />
          </g>
        </g>
      ))}
      <g transform="translate(236 132)" fill="#F5EFE9" stroke="#7A6193" strokeWidth="2.2">
        <g className="story-grow">
          <ellipse cx="0" cy="-15" rx="7" ry="14" />
          <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(60)" />
          <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(120)" />
          <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(180)" />
          <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(240)" />
          <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(300)" />
          <circle r="4" fill="#7A6193" stroke="none" />
        </g>
      </g>
    </svg>
  );
}
