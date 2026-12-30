import * as React from "react"

import { ShaderCanvas } from "@/components/swank/shader-canvas"
import { cn } from "@/lib/utils"

const fragment = /* glsl */ `
uniform float uEnergy, uChurn;
vec4 draw(vec2 uv, vec2 p) {
  float a = atan(p.y, p.x), r = length(p);
  float wobble = (fbm(vec2(cos(a), sin(a)) * 1.6 + uTime * .5) - .47) * (.12 + uEnergy * .5);
  float d = r - (.6 + uEnergy * .08 + wobble);
  float inside = smoothstep(.012, -.012, d);
  vec2 q = p * 1.7; q = turn(uTime * (.15 + uChurn) + r * 1.6) * q;
  float flow = fbm(q + fbm(q * 1.4 - uTime * .25) * 1.8);
  float rim = exp(d * 7.);
  vec3 color = ramp(smoothstep(.2, .85, flow + rim * .25));
  float shine = exp(-length(p - vec2(-.2, .26)) * 6.) * .6;
  vec3 body = mix(color * .55, color, .4 + rim) + shine + pow(smoothstep(.45, .8, flow), 3.) * .35;
  if (uDark < .5) body = mix(body, vec3(1), .18);
  vec4 halo = glow(mix(uA, uB, .5), exp(-max(d, 0.) * 8.) * (.35 + uEnergy));
  halo *= smoothstep(1., .86, r);
  return mix(halo, solid(body), inside);
}`

const moods = { idle: { energy: 0.06, churn: 0, speed: 0.6 }, listening: { energy: 0.22, churn: 0, speed: 1 }, thinking: { energy: 0.08, churn: 0.9, speed: 1.3 }, speaking: { energy: 0.42, churn: 0.1, speed: 1.7 } }

/** A glowing orb for a voice assistant. */
export function VoiceOrb({
  state = "idle",
  level,
  colors = ["#4f46e5", "#a855f7", "#67e8f9"],
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { state?: keyof typeof moods; level?: number; colors?: [string, string, string] }) {
  const { energy, churn, speed } = moods[state]
  const goal = level === undefined ? energy : 0.05 + level * 0.6
  const [now, setNow] = React.useState({ energy: goal, churn })
  React.useEffect(() => {
    let frame = 0
    const ease = () => {
      setNow((at) => ({ energy: at.energy + (goal - at.energy) * 0.14, churn: at.churn + (churn - at.churn) * 0.08 }))
      if (++steps < 60) frame = requestAnimationFrame(ease)
    }
    let steps = 0
    frame = requestAnimationFrame(ease)
    return () => cancelAnimationFrame(frame)
  }, [goal, churn])
  return (
    <div role="img" aria-label={`Assistant is ${state}`} className={cn("relative size-56", className)} {...props}>
      <ShaderCanvas fragment={fragment} colors={colors} speed={speed} uniforms={{ uEnergy: now.energy, uChurn: now.churn }} />
    </div>
  )
}
