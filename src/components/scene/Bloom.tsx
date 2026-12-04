/** Sofia's flower, placed by its caller: among the leaves of the passage, on the corners of a frame */
export function Bloom({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="-32 -32 64 64" className={`absolute ${className}`} fill="#F5EFE9" stroke="#7A6193" strokeWidth="2.2">
      <ellipse cx="0" cy="-15" rx="7" ry="14" />
      <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(60)" />
      <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(120)" />
      <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(180)" />
      <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(240)" />
      <ellipse cx="0" cy="-15" rx="7" ry="14" transform="rotate(300)" />
      <circle r="4" fill="#7A6193" stroke="none" />
    </svg>
  );
}
