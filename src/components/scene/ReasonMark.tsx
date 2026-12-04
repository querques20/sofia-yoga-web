/** the small drawing over a reason, on the prenatal and postnatal pages: a smile (`asyouare`), three circles that
 *  grow (`adapts`), a leaf (`gentle`) */
export function ReasonMark({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 56 56" className="h-14 w-14" fill="none" stroke="#7A6193" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="28" cy="28" r="26" fill="#F5EFE9" stroke="none" />
      {id === "asyouare" && (
        <>
          <path d="M19 31 C 22.5 38 33.5 38 37 31" />
          <path d="M22 22 L 22 24 M 34 22 L 34 24" />
        </>
      )}
      {id === "adapts" && (
        <>
          <circle cx="12.5" cy="33" r="4" />
          <circle cx="24" cy="31" r="6" />
          <circle cx="39.5" cy="28.5" r="8.5" />
        </>
      )}
      {id === "gentle" && (
        <>
          <path d="M17 39 C 17 26 26 17.5 40 16.5 C 40 30 31 39 17 39 Z" />
          <path d="M17 39 C 23 32 29 26 34.5 21.5" />
        </>
      )}
    </svg>
  );
}
