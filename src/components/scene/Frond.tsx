export type Kind = "sprig" | "grass" | "broad";

// one silhouette of a plant, in the colour of its row, drawn from its foot at the middle of the bottom edge
export function Frond({ kind }: { kind: Kind }) {
  if (kind === "grass") {
    return (
      <>
        <path d="M56 160 C 50 110 38 64 14 22 C 42 60 58 110 66 160 Z" />
        <path d="M60 160 C 60 100 66 50 82 6 C 80 56 76 110 72 160 Z" />
        <path d="M52 160 C 40 124 24 98 2 80 C 28 92 48 122 62 160 Z" />
        <path d="M66 160 C 72 120 88 92 114 70 C 96 96 84 124 76 160 Z" />
      </>
    );
  }
  if (kind === "broad") {
    return (
      <>
        <path d="M60 160 C 18 126 14 60 60 6 C 106 60 102 126 60 160 Z" />
        <path d="M60 150 C 59 110 60 70 60 30" fill="none" stroke="#39463A" strokeWidth="2" strokeLinecap="round" opacity="0.12" />
      </>
    );
  }
  return (
    <>
      <path d="M60 160 C 58 120 60 80 64 30" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M60 132 C 30 128 12 108 10 84 C 38 86 58 106 60 132 Z" />
      <path d="M61 104 C 88 96 100 74 98 50 C 72 58 58 80 61 104 Z" />
      <path d="M62 78 C 40 70 30 50 32 28 C 54 36 64 56 62 78 Z" />
      <path d="M60 146 C 86 144 104 128 108 108 C 82 108 62 124 60 146 Z" />
      <path d="M64 52 C 76 40 80 22 74 4 C 62 16 58 36 64 52 Z" />
    </>
  );
}
