export type PoseId =
  | "mountain"
  | "armsUp"
  | "fold"
  | "halfLift"
  | "plank"
  | "cobra"
  | "downDog"
  | "seated"
  | "tree"
  | "warrior"
  | "child"
  | "star";

/**
 * A pose of the drawn figure (Figure) as a skeleton, on a 100 × 100 canvas with the ground at about 96. Angles
 * are in degrees on the screen: 0 points right (where she looks), 90 down, -90 up, 180 left.
 *
 * - `hip`: the middle of her pelvis, the root everything hangs from.
 * - `torso`: the angle from the hips to the neck. `arch`: how far the spine bows, + to the belly, - to the back.
 * - `nod`: the head's tilt off the torso's line, + chin down, - chin up.
 * - `side`: 0 she faces us, her shoulders and hips spread; 1 she is seen from the side, both on one line.
 * - `tuck`: her toes tucked under on the floor (plank), from 0 to 1.
 * - each arm: the upper arm's angle and the forearm's; each leg: the thigh's and the shin's. `L` is the far one,
 *   drawn behind, `R` the near one.
 *
 * Two poses blend joint by joint (figure-geometry.ts, `blend`): each bone turns the short way round and each
 * elbow and knee opens or closes, so she moves as a body does and never folds through herself
 */
export type Pose = {
  hip: [number, number];
  torso: number;
  arch: number;
  nod: number;
  side: number;
  tuck: number;
  armL: [number, number];
  armR: [number, number];
  legL: [number, number];
  legR: [number, number];
};

export const POSES: Record<PoseId, Pose> = {
  // standing, arms along the body
  mountain: { hip: [50, 52], torso: -90, arch: 0, nod: 0, side: 0, tuck: 0, armL: [97, 94], armR: [83, 86], legL: [91, 90], legR: [89, 90] },
  // standing, arms raised overhead, the chest open
  armsUp: { hip: [50, 52], torso: -92, arch: 1, nod: -10, side: 0, tuck: 0, armL: [250, 262], armR: [-70, -82], legL: [91, 90], legR: [89, 90] },
  // folded forward from the hips, the back round, the palms on the floor by her feet, the elbows bent forward
  fold: { hip: [43, 52], torso: 70, arch: -4, nod: 5, side: 1, tuck: 0, armL: [55, 158], armR: [58, 162], legL: [96, 90], legR: [94, 90] },
  // half lift: the back long and flat, the hands on the shins, looking down ahead
  halfLift: { hip: [42, 52], torso: 22, arch: 0, nod: 15, side: 1, tuck: 0, armL: [141, 147], armR: [145, 143], legL: [92, 90], legR: [90, 90] },
  // plank: one line from the head to the heels, on straight arms, the toes tucked
  plank: { hip: [53.9, 75.3], torso: -22, arch: 0, nod: 10, side: 1, tuck: 1, armL: [92, 90], armR: [88, 91], legL: [158, 158], legR: [157, 159] },
  // cobra: the hips and legs on the floor, the chest lifted on the hands, the elbows close in, looking ahead
  cobra: { hip: [46, 90], torso: -55, arch: 5, nod: -30, side: 1, tuck: 0, armL: [114, 58], armR: [110, 62], legL: [177, 179], legR: [179, 180] },
  // downward dog: the hips high, the arms long in line with the back, the heels down
  downDog: { hip: [36, 55], torso: 45, arch: 0, nod: 25, side: 1, tuck: 0, armL: [45, 45], armR: [47, 44], legL: [116, 116], legR: [114, 117] },
  // sitting cross-legged, the hands on the thighs
  seated: { hip: [50, 84], torso: -90, arch: 0, nod: 0, side: 0, tuck: 0, armL: [104, 112], armR: [76, 68], legL: [165, 8], legR: [15, 172] },
  // tree: on the far leg, the near foot on the inner thigh, the knee open, the palms joined overhead
  tree: { hip: [54.5, 52], torso: -90, arch: 0, nod: 0, side: 0, tuck: 0, armL: [258, 317], armR: [-78, -137], legL: [90, 90], legR: [50, 175] },
  // warrior II: the arms long to each side, the near knee bent over its ankle, the far leg long behind
  warrior: { hip: [50, 61], torso: -90, arch: 0, nod: 0, side: 0, tuck: 0, armL: [180, 180], armR: [0, 0], legL: [129, 129], legR: [35, 90] },
  // child's pose: sitting on the heels, folded over the thighs, the arms long ahead on the floor
  child: { hip: [33, 82.5], torso: 12, arch: -5, nod: 20, side: 1, tuck: 0, armL: [9, 6], armR: [7, 4], legL: [24, 177], legR: [26, 178] },
  // standing wide, the arms open: joy
  star: { hip: [50, 56], torso: -90, arch: 0, nod: -10, side: 0, tuck: 0, armL: [225, 230], armR: [-45, -50], legL: [118, 118], legR: [62, 62] },
};
