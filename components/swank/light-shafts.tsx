import { ShaderCanvas, type BackdropProps } from "@/components/swank/shader-canvas"

const fan = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 d = p - vec2((uPointer.x - .5) * uHover * .8, -1.7); float a = atan(d.x, d.y), r = length(d);
  float wide = noise(vec2(a * 5. + uTime * .1, uTime * .05)), thin = noise(vec2(a * 17. - uTime * .13, 7. + uTime * .06));
  float rays = pow(wide, 1.6) * .75 + pow(thin, 2.4) * .55 + wide * thin * .5;
  float fall = exp(-max(r - .7, 0.) * 1.05) * smoothstep(1.25, .1, abs(a));
  return glow(ramp(rays * .55 + fall * .35), (rays * 1.9 + .25) * fall * (uDark > .5 ? 1. : .6));
}`

const slant = /* glsl */ `
vec4 draw(vec2 uv, vec2 p) {
  vec2 q = turn(-.62) * p, m = turn(-.62) * ((uPointer * 2. - 1.) * uSize / min(uSize.x, uSize.y)); float sum = 0., tint = 0.;
  for (float i = 0.; i < 4.; i++) {
    float s = 2.2 + i * i * 1.9, x = q.x * s + i * 3.7, id = floor(x), h = hash(vec2(id, i)), f = fract(x);
    float run = fract(q.y * .2 + h * 7. - uTime * (.018 + h * .03));
    // A strip has one sharp side and one that fades, like light past the edge of a blind.
    float strip = smoothstep(0., .012 * s, f) * exp(-f * (2.2 + h * 5.));
    float l = step(.3, h) * strip * pow(sin(run * PI), 3.) * (.3 + h * .8) / (1. + i * .25);
    l *= 1. + uHover * 1.4 * exp(-abs(q.x - m.x) * 3.);
    sum += l; tint += l * h;
  }
  float fade = smoothstep(-1.3, .9, p.y + p.x * .25);
  return glow(ramp(tint / max(sum, .001) * .75 + sum * .3), sum * fade * (uDark > .5 ? 1.5 : .85));
}`

/** Soft rays that fan out from an edge, or slide past in slanted strips. */
export function LightShafts({ slanted = false, colors = slanted ? ["#475569", "#818cf8", "#e0e7ff"] : ["#6d28d9", "#a78bfa", "#ddd6fe"], ...props }: BackdropProps & { slanted?: boolean }) {
  return <ShaderCanvas key={String(slanted)} fragment={slanted ? slant : fan} colors={colors} {...props} />
}
