/**
 * The line above a row of the Home: a faint track, and over it the line that draws from the left when the row
 * comes in (`[data-trait]`: the scene around it draws it). `dark`: in the page's colour, on the green card
 */
export function Trait({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`absolute inset-x-0 top-0 block h-px ${dark ? "bg-pagina/20" : "bg-verde/20"}`} aria-hidden="true">
      <span data-trait className={`block h-[2px] rounded-full ${dark ? "bg-pagina" : "bg-verde"}`} />
    </span>
  );
}
