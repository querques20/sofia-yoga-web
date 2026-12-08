"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { SOUFFLE, type Fase, type Respiracion } from "@/lib/souffle";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Figure } from "./Figure";
import { blend, frame, placeAt, type Frame, type Pt } from "./figure-geometry";
import type { OutfitId } from "./outfits";
import { POSES, type PoseId } from "./poses";

type Props = {
  /** the poses it goes through, round and round: at least two */
  sequence: PoseId[];
  /** how many poses in it starts: figures side by side with different offsets flow one behind the other */
  offset?: number;
  /** each in-breath goes from an even pose of the round to the next and each out-breath from an odd one, as a
   *  sun salutation is breathed (the arms rise on an in-breath, the body folds on an out-breath) */
  breathed?: boolean;
  outfit?: OutfitId;
  /** the breath she follows: the site's, or one of her own when she has to go quicker (souffle.ts) */
  respiracion?: Respiracion;
  label?: string;
  className?: string;
};

type Shape = "hips" | "hem" | "top" | "armL" | "armR" | "legL" | "legR" | "strand";
type Place = "handL" | "handR" | "footL" | "footR" | "neck";

// how the loose strand of hair follows her head: how far it swings for each unit its root moves sideways in a
// frame, how far at most, and how much of the way back to hanging it goes in a frame. It eases back and never
// swings past hanging: no spring, nothing that bounces
const TRAIL = 14;
const TRAIL_MAX = 40;
const SETTLE = 0.18;

/**
 * A figure (Figure) going from pose to pose at the site's own breath, or at a breath of her own (`respiracion`):
 * each in-breath takes her to the next pose of her round and each out-breath to the one after, the way a vinyasa
 * follows the breath (lib/souffle.ts: four seconds in, six out, for the site). The breath slows into each pose and out of it, her chest swells as she breathes in, and
 * the loose strand of her hair trails behind her head and settles. Her skeleton is blended joint by joint and her
 * body grown on it again on every frame (figure-geometry.ts). It rests while off screen; with reduced motion she
 * stands in her first pose
 */
export function Flow({ sequence, offset = 0, breathed = false, outfit = "sofia", respiracion = SOUFFLE, label, className = "" }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const first = sequence[offset % sequence.length];

  useGSAP(
    () => {
      const box = root.current;
      if (!box || still || sequence.length < 2) return;
      // her parts, found once: what each one is in a frame
      const shapes = Array.from(box.querySelectorAll<SVGPathElement>("[data-shape]")).map((el) => [el, el.dataset.shape as Shape] as const);
      const places = Array.from(box.querySelectorAll<SVGGElement>("[data-place]")).map((el) => [el, el.dataset.place as Place] as const);
      const caps = Array.from(box.querySelectorAll<SVGCircleElement>("[data-shoulder]")).map((el) => [el, Number(el.dataset.shoulder)] as const);
      const head = box.querySelector<SVGGElement>("[data-head]");
      if (!head) return;
      const paint = (f: Frame) => {
        shapes.forEach(([el, part]) => el.setAttribute("d", f[part]));
        places.forEach(([el, part]) => el.setAttribute("transform", placeAt(f[part])));
        caps.forEach(([el, i]) => {
          el.setAttribute("cx", String(f.shoulders[i][0]));
          el.setAttribute("cy", String(f.shoulders[i][1]));
        });
        head.setAttribute("transform", f.head);
      };
      let step = offset % sequence.length;
      let phase: Fase | null = null;
      let hair = 90;
      let lastRoot: Pt | null = null;
      return respiracion.escuchar((v, fase) => {
        // a new half-breath: the pose it was going to becomes the one it leaves
        if (phase && fase !== phase) step = (step + 1) % sequence.length;
        // a breathed round keeps its in-breaths on even poses
        if (breathed && fase !== phase && (fase === "inspire") !== (step % 2 === 0)) step = (step + 1) % sequence.length;
        phase = fase;
        // the breath fills from 0 to 1 and empties from 1 to 0: either way she goes from one pose to the next
        const t = fase === "inspire" ? v : 1 - v;
        const f = frame(blend(POSES[sequence[step]], POSES[sequence[(step + 1) % sequence.length]], t), v, hair);
        paint(f);
        // the strand swings away from the way its root moves, and eases back to hanging
        const moved = lastRoot ? f.strandRoot[0] - lastRoot[0] : 0;
        lastRoot = f.strandRoot;
        hair += (90 + Math.max(-TRAIL_MAX, Math.min(TRAIL_MAX, moved * TRAIL)) - hair) * SETTLE;
      }, box);
    },
    { scope: root, dependencies: [still, offset, breathed, respiracion, sequence.join(" ")], revertOnUpdate: true },
  );

  return (
    <div ref={root} className={className}>
      <Figure pose={first} outfit={outfit} label={label} className="w-full" />
    </div>
  );
}
