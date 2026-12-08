import { useId } from "react";
import { CabezaDeGuerrera } from "../ilustraciones/cara";
import { frame, placeAt, type Frame } from "./figure-geometry";
import { OUTFITS, type Outfit, type OutfitId } from "./outfits";
import { POSES, type PoseId } from "./poses";

/** the skin's edge, a shade deeper: it keeps an arm on a sand mat and a hand on a foot apart. It is painted under
 *  the fill (`paint-order`), so only its outer half shows and a joint where two bones overlap shows no seam */
const edge = (stroke: string) => ({ stroke, strokeWidth: 1, paintOrder: "stroke" as const });

/** a hand: the palm lying along the forearm and the thumb on its upper side */
function Hand({ fill, stroke }: { fill: string; stroke: string }) {
  return (
    <>
      <ellipse rx="3.4" ry="2.3" fill={fill} {...edge(stroke)} />
      <ellipse cx="-0.5" cy="-1.9" rx="1.6" ry="0.95" transform="rotate(-38)" fill={fill} {...edge(stroke)} />
    </>
  );
}

/** her body in one frame (figure-geometry.ts), in her clothes. Every part carries what Flow needs to find it and
 *  move it */
export function FigureBody({ f, dots, o }: { f: Frame; dots: string; o: Outfit }) {
  return (
    <>
      {/* the far arm and its hand, behind her */}
      <path data-shape="armL" d={f.armL} fill={o.skinFar} {...edge(o.edgeFar)} />
      <g data-place="handL" transform={placeAt(f.handL)}>
        <Hand fill={o.skinFar} stroke={o.edgeFar} />
      </g>
      {/* her legs, the far one first, and her bare feet */}
      <path data-shape="legL" d={f.legL} fill={o.legsFar} />
      <g data-place="footL" transform={placeAt(f.footL)}>
        <ellipse rx="5" ry="2.4" fill={o.skinFar} {...edge(o.edgeFar)} />
      </g>
      <path data-shape="legR" d={f.legR} fill={o.legs} />
      <g data-place="footR" transform={placeAt(f.footR)}>
        <ellipse rx="5" ry="2.4" fill={o.skin} {...edge(o.edge)} />
      </g>
      {/* the neck, under the top's neckline */}
      <g data-place="neck" transform={placeAt(f.neck)}>
        <ellipse rx="2.6" ry="3.6" fill={o.skin} {...edge(o.edge)} />
      </g>
      {/* the leggings' hips, the top's hem, and the top with its dots */}
      <path data-shape="hips" d={f.hips} fill={o.legs} />
      <path data-shape="hem" d={f.hem} fill={o.hem} />
      <path data-shape="top" d={f.top} fill={o.top} />
      <path data-shape="top" d={f.top} fill={`url(#${dots})`} opacity="0.6" />
      {/* the near arm and its hand, then the top's two shoulders, rounded, the near arm coming out from under its own */}
      <path data-shape="armR" d={f.armR} fill={o.skin} {...edge(o.edge)} />
      <g data-place="handR" transform={placeAt(f.handR)}>
        <Hand fill={o.skin} stroke={o.edge} />
      </g>
      {f.shoulders.map(([x, y], i) => (
        <g key={i}>
          <circle data-shoulder={i} cx={x} cy={y} r="2.9" fill={o.top} />
          <circle data-shoulder={i} cx={x} cy={y} r="2.9" fill={`url(#${dots})`} opacity="0.6" />
        </g>
      ))}
      {/* a loose strand of hair from her bun, hanging, and her head over its root */}
      <path data-shape="strand" d={f.strand} fill="none" stroke={o.hair} strokeWidth="1.1" strokeLinecap="round" />
      <g data-head transform={f.head}>
        <CabezaDeGuerrera piel={o.skin} pelo={o.hair} brillo={o.shine} gomita={o.tie} />
      </g>
    </>
  );
}

type Props = { pose: PoseId; outfit?: OutfitId; className?: string; grow?: boolean; label?: string };

/**
 * Her, in a pose (poses.ts): the hero's warrior made small, the same person as the drawings around her, or, in a
 * group, someone else in her own clothes (`outfit`, outfits.ts). Her head is the warrior's own (ilustraciones/
 * cara.tsx: the face, the hair pulled back into its bun with its tie, the earring), turned with her torso, and a
 * loose strand of her hair hangs from the bun; her body is grown on the pose's skeleton (figure-geometry.ts): the
 * top with its dots and hem over the leggings, the shoulders sloping to a bare neck, arms that bend at the elbow
 * and legs at the knee, hands with their thumbs and feet that lie flat once they reach the floor, what is further
 * away a little darker. Flow moves her from pose to pose. Decoration unless given a `label`. `grow`: she grows from
 * her feet when the stop around her arrives (`story-grow`, StoryArrival)
 */
export function Figure({ pose, outfit = "sofia", className = "", grow = false, label }: Props) {
  const dots = `figure-dots-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const o = OUTFITS[outfit];
  const body = <FigureBody f={frame(POSES[pose])} dots={dots} o={o} />;
  return (
    <svg viewBox="0 0 100 100" className={`overflow-visible ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <pattern id={dots} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <circle cx="1.5" cy="1.5" r="1.1" fill={o.dots} />
          <circle cx="4.5" cy="4.5" r="0.9" fill={o.dots} />
        </pattern>
      </defs>
      {grow ? <g className="story-grow">{body}</g> : body}
    </svg>
  );
}
