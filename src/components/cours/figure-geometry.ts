// The drawn figure's body (Figure), grown on the joints of a pose (poses.ts). From the hip, her root, the skeleton
// gives the neck and the shoulders, the elbows and wrists, the knees and ankles; every bone then becomes a filled
// shape with a width that changes along it and round ends, so two bones that meet at a joint overlap in a round
// elbow or knee. Her top, its hem and her leggings are cut from the torso's one shape. `blend` mixes two poses
// joint by joint, which is how Flow moves her

import type { Pose } from "./poses";

export type Pt = [number, number];
export type Placed = { x: number; y: number; angle: number };
type Cubic = [Pt, Pt, Pt, Pt];

/** what is drawn of her in one pose: the shapes' outlines, where the small parts sit, how her head is placed */
export type Frame = {
  hips: string;
  hem: string;
  top: string;
  armL: string;
  armR: string;
  legL: string;
  legR: string;
  handL: Placed;
  handR: Placed;
  footL: Placed;
  footR: Placed;
  neck: Placed;
  /** the far shoulder and the near one, where the top's shoulders round off */
  shoulders: [Pt, Pt];
  head: string;
  /** a loose strand of hair from the bun, and the point it hangs from (Flow follows that point to make it trail) */
  strand: string;
  strandRoot: Pt;
};

// her bones' lengths
const TORSO = 30;
const SHOULDER_AT = 26;
// where the top starts on the spine: at the shoulders, and its upper edge only a little rounded, so it slopes up to
// the neck as shoulders do and leaves the neck bare (a round start as wide as the shoulders rose over the neck and
// round the head like a hood: Facundo, 2026-12-08)
const COLLAR = 26.8;
const COLLAR_ROUND = 0.28;
const SHOULDER_SPREAD = 7.5;
const HIP_SPREAD = 4.5;
const UPPER_ARM = 14.5;
const FOREARM = 13;
const THIGH = 21;
const SHIN = 19.5;
// how wide the torso is along it, from the neck to the hips, facing us and from the side: the shoulders, the
// chest, the waist, the hips
const FRONT: Pt[] = [
  [0, 17.5],
  [0.22, 16],
  [0.6, 12.5],
  [1, 15.5],
];
const SIDE: Pt[] = [
  [0, 11.5],
  [0.25, 13],
  [0.6, 10],
  [1, 12],
];
// how wide a limb is at its start, its joint and its end
const ARM = [5.2, 4.4, 3.8];
const LEG = [10, 7.4, 5.6];
// how far down the torso her top and its hem reach
const TOP_ENDS = 0.7;
const HEM_ENDS = 0.75;
// where the head meets the neck in the head's own drawing (ilustraciones/cara.tsx, CabezaDeGuerrera), and how
// much smaller it is on the figure's canvas
const HEAD_ANCHOR: Pt = [220, 136];
const HEAD_SCALE = 0.162;
// where the loose strand leaves the bun, in the head's own drawing, and how long it is on the figure
const STRAND_ROOT: Pt = [163, 88];
const STRAND = 6.5;
// how much the chest swells and the shoulders rise at the top of an in-breath
const SWELL = 0.04;
const SHOULDERS_RISE = 0.6;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const r = (n: number) => Math.round(n * 10) / 10;
const dir = (degrees: number): Pt => [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
const add = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
const mixPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** an angle brought into (-180, 180] */
const norm = (degrees: number) => ((((degrees + 180) % 360) + 360) % 360) - 180;
/** from one angle to the other the short way round */
const mixAngle = (a: number, b: number, t: number) => a + norm(b - a) * t;

function widthAt(stops: Pt[], t: number) {
  for (let i = 1; i < stops.length; i++) {
    const [t0, w0] = stops[i - 1];
    const [t1, w1] = stops[i];
    if (t <= t1) return lerp(w0, w1, (t - t0) / (t1 - t0));
  }
  return stops[stops.length - 1][1];
}

function at([p0, p1, p2, p3]: Cubic, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
}

/** which way the curve goes at `t`, as a unit vector */
function tangent([p0, p1, p2, p3]: Cubic, t: number): Pt {
  const u = 1 - t;
  let x = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  let y = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  if (Math.hypot(x, y) < 0.001) {
    x = p3[0] - p0[0];
    y = p3[1] - p0[1];
  }
  const far = Math.hypot(x, y) || 1;
  return [x / far, y / far];
}

/** the first part of a curve, up to `u` */
function firstPart([p0, p1, p2, p3]: Cubic, u: number): Cubic {
  const p01 = mixPt(p0, p1, u);
  const p12 = mixPt(p1, p2, u);
  const p23 = mixPt(p2, p3, u);
  const p012 = mixPt(p01, p12, u);
  const p123 = mixPt(p12, p23, u);
  return [p0, p01, p012, mixPt(p012, p123, u)];
}

/** a straight bone from one joint to the next */
const straight = (a: Pt, b: Pt): Cubic => [a, mixPt(a, b, 1 / 3), mixPt(a, b, 2 / 3), b];

/**
 * The shape round a curve: one side out, round its end, the other side back and round its start. `endRound` and
 * `startRound` flatten an end, from 1 (a half circle) towards 0 (cut straight across), as the hem of a top
 */
function outline(c: Cubic, width: (t: number) => number, steps: number, startRound = 1, endRound = 1): string {
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = at(c, t);
    const [tx, ty] = tangent(c, t);
    const w = width(t) / 2;
    left.push([p[0] - ty * w, p[1] + tx * w]);
    right.push([p[0] + ty * w, p[1] - tx * w]);
  }
  const end = at(c, 1);
  const te = tangent(c, 1);
  const ne: Pt = [-te[1], te[0]];
  const we = width(1) / 2;
  const start = at(c, 0);
  const ts = tangent(c, 0);
  const ns: Pt = [-ts[1], ts[0]];
  const ws = width(0) / 2;
  const endCap: Pt[] = [];
  const startCap: Pt[] = [];
  for (let k = 1; k < 7; k++) {
    const a = (k / 7) * Math.PI;
    endCap.push(add(add(end, ne, Math.cos(a) * we), te, Math.sin(a) * we * endRound));
    startCap.push(add(add(start, ns, -Math.cos(a) * ws), ts, -Math.sin(a) * ws * startRound));
  }
  const points = [...left, ...endCap, ...right.reverse(), ...startCap];
  return `M${points.map(([x, y]) => `${r(x)} ${r(y)}`).join(" L ")} Z`;
}

/** a limb's two bones, each from one width to the next, as one shape: their round ends meet at the joint */
function limbShape(a: Pt, joint: Pt, b: Pt, widths: number[]) {
  return [straight(a, joint), straight(joint, b)].map((bone, i) => outline(bone, (t) => lerp(widths[i], widths[i + 1], t), 4)).join(" ");
}

/** the hand: lying along the forearm in the air, flat on the floor with the fingers ahead once the wrist is down */
function hand(wrist: Pt, fore: number): Placed {
  const flat = clamp01((wrist[1] - 84) / 6);
  const along = add(wrist, dir(fore), 2);
  const center = mixPt(along, [wrist[0] + 2.4, wrist[1] + 1.3], flat);
  return { x: r(center[0]), y: r(center[1]), angle: r(mixAngle(norm(fore), 0, flat)) };
}

/** the foot: flat on the ground with the toes ahead when the shin stands on it; otherwise along the shin (pointed,
 *  as lying down) or, as far as `tuck`, with the toes tucked under on the floor */
function foot(ankle: Pt, shin: number, tuck: number): Placed {
  const standing = clamp01((Math.sin((shin * Math.PI) / 180) - 0.6) / 0.25);
  const loose = mixAngle(norm(shin), 100, tuck);
  const center = mixPt(add(ankle, dir(loose), 2.4), [ankle[0] + 2.6, ankle[1] + 2.3], standing);
  return { x: r(center[0]), y: r(center[1]), angle: r(mixAngle(loose, 0, standing)) };
}

const round = (p: Pt): Pt => [r(p[0]), r(p[1])];

/** where a hand, a foot or the neck sits: each is drawn round its own middle, then moved and turned there */
export const placeAt = (p: Placed) => `translate(${p.x} ${p.y}) rotate(${p.angle})`;

/**
 * Her body in a pose. `breath`, from 0 to 1: how full her lungs are, which swells her chest and lifts her
 * shoulders a little. `hair`: the angle the loose strand hangs at, 90 being straight down
 */
export function frame(p: Pose, breath = 0, hair = 90): Frame {
  const up = dir(p.torso);
  const across = dir(p.torso + 90);
  const spread = 1 - p.side;
  const neck = add(p.hip, up, TORSO);
  const shoulders = add(p.hip, up, SHOULDER_AT + SHOULDERS_RISE * breath);
  const shoulderL = add(shoulders, across, -SHOULDER_SPREAD * spread);
  const shoulderR = add(shoulders, across, SHOULDER_SPREAD * spread);
  const hipL = add(p.hip, across, -HIP_SPREAD * spread);
  const hipR = add(p.hip, across, HIP_SPREAD * spread);
  const elbowL = add(shoulderL, dir(p.armL[0]), UPPER_ARM);
  const wristL = add(elbowL, dir(p.armL[1]), FOREARM);
  const elbowR = add(shoulderR, dir(p.armR[0]), UPPER_ARM);
  const wristR = add(elbowR, dir(p.armR[1]), FOREARM);
  const kneeL = add(hipL, dir(p.legL[0]), THIGH);
  const ankleL = add(kneeL, dir(p.legL[1]), SHIN);
  const kneeR = add(hipR, dir(p.legR[0]), THIGH);
  const ankleR = add(kneeR, dir(p.legR[1]), SHIN);

  // the spine, from the collar to the hips, bowed by `arch`
  const collar = add(p.hip, up, COLLAR + SHOULDERS_RISE * breath);
  const toHip: Pt = [p.hip[0] - collar[0], p.hip[1] - collar[1]];
  const spine: Cubic = [collar, add(add(collar, toHip, 1 / 3), across, p.arch), add(add(collar, toHip, 2 / 3), across, p.arch), p.hip];
  // the chest swells with the breath, the hips do not
  const width = (t: number) => lerp(widthAt(FRONT, t), widthAt(SIDE, t), p.side) * (1 + SWELL * breath * (1 - t));

  const headAt = add(neck, up, 2.4);
  const turn = p.torso + 90;
  const neckAt = add(neck, up, 0.6);

  // the strand: from the bun, wherever the head has turned it, hanging at `hair` with a slight S
  const headTurn = ((turn + p.nod) * Math.PI) / 180;
  const lx = (STRAND_ROOT[0] - HEAD_ANCHOR[0]) * HEAD_SCALE;
  const ly = (STRAND_ROOT[1] - HEAD_ANCHOR[1]) * HEAD_SCALE;
  const root: Pt = [headAt[0] + lx * Math.cos(headTurn) - ly * Math.sin(headTurn), headAt[1] + lx * Math.sin(headTurn) + ly * Math.cos(headTurn)];
  const hang = dir(hair);
  const aside: Pt = [-hang[1], hang[0]];
  const c1 = add(add(root, hang, STRAND * 0.36), aside, 0.9);
  const c2 = add(add(root, hang, STRAND * 0.7), aside, -0.8);
  const tip = add(root, hang, STRAND);
  return {
    // the pelvis ends nearly flat under the hip joints: a round end showed as a bulge between the legs from the front
    hips: outline(spine, width, 12, COLLAR_ROUND, 0.4),
    hem: outline(firstPart(spine, HEM_ENDS), (t) => width(t * HEM_ENDS) + 0.5, 10, COLLAR_ROUND, 0.35),
    top: outline(firstPart(spine, TOP_ENDS), (t) => width(t * TOP_ENDS), 10, COLLAR_ROUND, 0.35),
    armL: limbShape(shoulderL, elbowL, wristL, ARM),
    armR: limbShape(shoulderR, elbowR, wristR, ARM),
    legL: limbShape(hipL, kneeL, ankleL, LEG),
    legR: limbShape(hipR, kneeR, ankleR, LEG),
    handL: hand(wristL, p.armL[1]),
    handR: hand(wristR, p.armR[1]),
    footL: foot(ankleL, p.legL[1], p.tuck),
    footR: foot(ankleR, p.legR[1], p.tuck),
    neck: { x: r(neckAt[0]), y: r(neckAt[1]), angle: r(turn) },
    shoulders: [round(shoulderL), round(shoulderR)],
    head: `translate(${r(headAt[0])} ${r(headAt[1])}) rotate(${r(turn + p.nod)}) scale(${HEAD_SCALE}) translate(${-HEAD_ANCHOR[0]} ${-HEAD_ANCHOR[1]})`,
    strand: `M${r(root[0])} ${r(root[1])} C ${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ${r(tip[0])} ${r(tip[1])}`,
    strandRoot: round(root),
  };
}

/** a limb from one pose to another: the bone from its socket turns the short way round, and the joint opens or
 *  closes as far as it has to */
function mixLimb([upperA, foreA]: [number, number], [upperB, foreB]: [number, number], t: number): [number, number] {
  const upper = mixAngle(upperA, upperB, t);
  return [upper, upper + lerp(norm(foreA - upperA), norm(foreB - upperB), t)];
}

/**
 * Her skeleton `t` of the way from one pose to the next. The arms go a little ahead of the body and the head a
 * little behind it, as a body moves: the movement is never one block
 */
export function blend(a: Pose, b: Pose, t: number): Pose {
  const ahead = 1 - (1 - t) ** 1.3;
  const behind = t ** 1.3;
  return {
    hip: mixPt(a.hip, b.hip, t),
    torso: mixAngle(a.torso, b.torso, t),
    arch: lerp(a.arch, b.arch, t),
    nod: lerp(a.nod, b.nod, behind),
    side: lerp(a.side, b.side, t),
    tuck: lerp(a.tuck, b.tuck, t),
    armL: mixLimb(a.armL, b.armL, ahead),
    armR: mixLimb(a.armR, b.armR, ahead),
    legL: mixLimb(a.legL, b.legL, t),
    legR: mixLimb(a.legR, b.legR, t),
  };
}
