export type OutfitId = "sofia" | "sky" | "earth";

/** what one figure wears and looks like: her skin (and its edge, and what is further away a shade deeper), her hair
 *  and its shine and tie, her top with its dots and hem, her leggings */
export type Outfit = {
  skin: string;
  skinFar: string;
  edge: string;
  edgeFar: string;
  hair: string;
  shine: string;
  tie: string;
  top: string;
  dots: string;
  hem: string;
  legs: string;
  legsFar: string;
};

/**
 * The figures' clothes and looks, all in the site's palette and its earth tones (the wood of the trees, the brown
 * Sofia asked for: «con un poco de marrón»). `sofia` is the hero's warrior; the other two make a group class read as
 * three people and not one drawn three times (Facundo, 2026-12-08), with skin of other tones, in the spirit of her
 * «le yoga est pour touxtes»
 */
export const OUTFITS: Record<OutfitId, Outfit> = {
  sofia: {
    skin: "#E6D8C7",
    skinFar: "#D8C5B0",
    edge: "#C8B199",
    edgeFar: "#BCA48A",
    hair: "#39463A",
    shine: "#A9BCA1",
    tie: "#7A6193",
    top: "#A9BCA1",
    dots: "#DDE4D9",
    hem: "#93A88C",
    legs: "#39463A",
    legsFar: "#414F43",
  },
  sky: {
    skin: "#CFA885",
    skinFar: "#BF9774",
    edge: "#AD8562",
    edgeFar: "#9E7654",
    hair: "#5A4334",
    shine: "#9C8268",
    tie: "#A9BCA1",
    top: "#A4C8D8",
    dots: "#DBE9EF",
    hem: "#8DB3C5",
    legs: "#5B4A6E",
    legsFar: "#655478",
  },
  earth: {
    skin: "#8E6749",
    skinFar: "#80593E",
    edge: "#6F4E35",
    edgeFar: "#62432D",
    hair: "#2B2622",
    shine: "#6E6560",
    tie: "#A4C8D8",
    top: "#9D87B6",
    dots: "#DCD1E8",
    hem: "#8A74A3",
    legs: "#6E5747",
    legsFar: "#786150",
  },
};
