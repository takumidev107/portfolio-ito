import { smooth, type Vec3 } from './sculpture';

export const HORSE_HIND_LEGS = [
  { part: 3, hip: [-.91, .03, .25], stifle: [-1.09, -.42, .25], hock: [-1.60, -.26, .25], fetlock: [-2.13, .13, .25], toe: [-2.25, .23, .25] },
  { part: 4, hip: [-.91, -.01, -.25], stifle: [-1.08, -.48, -.25], hock: [-1.51, -.80, -.25], fetlock: [-1.81, -1.10, -.25], toe: [-1.87, -1.15, -.25] },
] as const;

type HindLeg = typeof HORSE_HIND_LEGS[number];
const chain = (leg: HindLeg) => [leg.hip, leg.stifle, leg.hock, leg.fetlock, leg.toe];

/** Skin weights follow distance along the bent bone chain, not an x cutoff.
 * Both sides therefore include the shin, cannon, pastern and hoof. */
export function hindLegWeights(position: Vec3, leg: HindLeg): [number, number, number] {
  const joints = chain(leg);
  let closest = Infinity, along = 0, traveled = 0, stifleDistance = 0, hockDistance = 0;
  for (let i = 0; i < joints.length - 1; i++) {
    const a = joints[i], b = joints[i + 1];
    const dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
    const t = Math.max(0, Math.min(1, ((position[0] - a[0]) * dx + (position[1] - a[1]) * dy) / (length * length)));
    const distance = Math.hypot(position[0] - a[0] - dx * t, position[1] - a[1] - dy * t);
    if (distance < closest) { closest = distance; along = traveled + t * length; }
    traveled += length;
    if (i === 0) stifleDistance = traveled;
    if (i === 1) hockDistance = traveled;
  }
  const attachment = 1 - smooth(.22, .38, closest);
  const centerBlend = 1 - (1 - smooth(.015, .14, Math.abs(position[2]))) * (1 - smooth(.22, .46, along));
  const influence = attachment * centerBlend;
  return [smooth(.03, stifleDistance * .72, along) * influence,
    smooth(stifleDistance - .11, stifleDistance + .11, along) * influence,
    smooth(hockDistance - .085, hockDistance + .085, along) * influence];
}

const number = (value: number) => value.toFixed(8);
const point = (p: readonly number[]) => `vec2(${number(p[0])},${number(p[1])})`;
const angle = (a: readonly number[], b: readonly number[]) => Math.atan2(b[1] - a[1], b[0] - a[0]);
const wrap = (value: number) => Math.atan2(Math.sin(value), Math.cos(value));
function restPose(leg: HindLeg) {
  const upper = angle(leg.hip, leg.stifle), shin = angle(leg.stifle, leg.hock), cannon = angle(leg.hock, leg.fetlock);
  return `hip=${point(leg.hip)};stifle=${point(leg.stifle)};hock=${point(leg.hock)};
    restUpper=${number(upper)};restStifle=${number(wrap(shin - upper))};restHock=${number(wrap(cannon - shin))};`;
}

/** Generated from the same joints as the anatomical surface and its weights. */
export const horseHindMotion = `
void animateHindLeg(inout vec3 p,inout vec3 n,float phase){
  vec2 hip,stifle,hock;
  float restUpper,restStifle,restHock;
  if(aMotion.x<3.5){${restPose(HORSE_HIND_LEGS[0])}}
  else{${restPose(HORSE_HIND_LEGS[1])}}
  float lift=smoothstep(.05,.95,.5+.5*sin(phase+.45));
  float upper=-1.62+sin(phase)*.68;
  float knee=-.055-1.20*lift;
  float ankle=.065+1.40*lift;
  // Distal joints first: their pivots then travel with the parent bones.
  float hockTurn=ankle-restHock;
  p.xy=mix(p.xy,turn2(p.xy-hock,hockTurn)+hock,aMotion.w);
  n.xy=turn2(n.xy,hockTurn*aMotion.w);
  float stifleTurn=knee-restStifle;
  p.xy=mix(p.xy,turn2(p.xy-stifle,stifleTurn)+stifle,aMotion.z);
  n.xy=turn2(n.xy,stifleTurn*aMotion.z);
  float hipTurn=upper-restUpper;
  p.xy=mix(p.xy,turn2(p.xy-hip,hipTurn)+hip,aMotion.y);
  n.xy=turn2(n.xy,hipTurn*aMotion.y);
}`;
