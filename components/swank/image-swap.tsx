import * as React from "react"

import { useEvery, useStill } from "@/components/swank/letters"
import { ShaderCanvas } from "@/components/swank/shader-canvas"
import { cn } from "@/lib/utils"

const start = /* glsl */ `
uniform float uStep;
vec3 a(vec2 uv) { return photo(uImageA, uRatioA, uv).rgb; }
vec3 b(vec2 uv) { return photo(uImageB, uRatioB, uv).rgb; }
`
const effects = {
  liquid: `${start}
vec4 draw(vec2 uv, vec2 p) {
  float n = fbm(uv * 3. + uTime * .1), t = uStep;
  float edge = smoothstep(0., .35, t * 1.7 - uv.x * .8 - n * .55 + .2);
  vec2 push = vec2(n - .5, fbm(uv * 3. + 7.) - .5) * .35;
  return solid(mix(a(uv + push * edge), b(uv - push * (1. - edge)), edge));
}`,
  burn: `${start}
vec4 draw(vec2 uv, vec2 p) {
  float n = fbm(p * 3.) * .5 + length(p) * .28;
  float d = n - uStep * 1.15;
  float fire = step(.001, uStep) * step(uStep, .999);
  vec3 color = mix(b(uv), a(uv), smoothstep(-.005, .005, d));
  color *= 1. - fire * smoothstep(.12, 0., d) * step(0., d) * .9;
  color += fire * (vec3(1., .42, .08) * exp(-abs(d) * 60.) * 1.4 + vec3(1., .8, .4) * exp(-abs(d) * 200.));
  return solid(color);
}`,
  pixels: `${start}
vec4 draw(vec2 uv, vec2 p) {
  vec2 id = floor(p * 11.);
  float at = hash(id) * .55 + (uv.x + 1. - uv.y) * .22;
  float t = smoothstep(at, at + .06, uStep * 1.1);
  return solid(mix(a(uv), b(uv), t) + (t * (1. - t)) * 1.6);
}`,
  blinds: `${start}
vec4 draw(vec2 uv, vec2 p) {
  float x = uv.x * 9., t = clamp(uStep * 2. - floor(x) / 9., 0., 1.);
  t = t * t * (3. - 2. * t);
  float f = fract(x) - .5, side = cos(t * PI), wide = abs(side) + .001;
  float inside = step(abs(f), .5 * wide);
  vec2 at = vec2((floor(x) + f / wide + .5) / 9., uv.y);
  return solid((side > 0. ? a(at) : b(at)) * inside * (.35 + .65 * wide));
}`,
}

/** Pictures that turn into each other. Click, or press Enter, for the next one. */
export function ImageSwap({
  images,
  effect = "liquid",
  index,
  hold = 3200,
  duration = 1100,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & { images: { src: string; alt: string }[]; effect?: keyof typeof effects; index?: number; hold?: number; duration?: number }) {
  const still = useStill()
  const [auto, setAuto] = React.useState(0)
  const wanted = (index ?? auto) % images.length
  const [{ from, to, step }, setChange] = React.useState({ from: wanted, to: wanted, step: 1 })
  useEvery(hold, index === undefined && images.length > 1, () => setAuto((now) => now + 1))
  React.useEffect(() => {
    if (wanted === to) return
    setChange({ from: to, to: wanted, step: still ? 1 : 0 })
  }, [wanted, to, still])
  React.useEffect(() => {
    if (still) return
    let [frame, began] = [0, 0]
    const run = (now: number) => {
      began ||= now
      const t = Math.min(1, (now - began) / duration)
      setChange((change) => ({ ...change, step: t }))
      if (t < 1) frame = requestAnimationFrame(run)
    }
    if (from !== to) frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [from, to, duration, still])
  return (
    <button
      type="button"
      aria-label={`${images[to].alt}. Picture ${to + 1} of ${images.length}. Show the next one.`}
      onClick={() => index === undefined && setAuto((now) => now + 1)}
      className={cn("relative block overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
      {...props}
    >
      {/* The picture behind the canvas is the one a visitor sees without WebGL. */}
      <img src={images[to].src} alt="" className="absolute inset-0 size-full object-cover" />
      <ShaderCanvas fragment={effects[effect]} images={[images[from].src, images[to].src]} uniforms={{ uStep: step }} />
    </button>
  )
}
