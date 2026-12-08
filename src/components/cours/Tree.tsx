/** a small tree of the park: the garden's canopy in three masses on a trunk. Decoration */
export function Tree({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden="true">
      <path d="M54 146 C 56 110 58 76 62 44 L 72 44 C 74 76 76 110 78 146 Z" fill="#CBB8A2" />
      {/* the canopy sways as the garden's does (`garden-canopy`, globals.css) */}
      <g className="garden-canopy">
        <ellipse cx="42" cy="56" rx="30" ry="24" transform="rotate(20 42 56)" fill="#C5D2BF" />
        <ellipse cx="70" cy="34" rx="40" ry="32" transform="rotate(-12 70 34)" fill="#A9BCA1" />
        <ellipse cx="96" cy="56" rx="26" ry="21" transform="rotate(-18 96 56)" fill="#8FA588" opacity="0.9" />
      </g>
    </svg>
  );
}
