import { ShaderCanvas } from "@/components/swank/shader-canvas"

const fragment = `
vec4 draw(vec2 uv, vec2 p) {
  float cloud = fbm(p * 1.4 + fbm(p * 2. + uTime * .1) + uTime * .05);
  return glow(ramp(cloud * 1.3), smoothstep(.3, .8, cloud) * 1.4);
}`

export default function Demo() {
  return (
    <div className="relative h-80 w-full max-w-3xl overflow-hidden rounded-2xl ring-1 ring-border">
      <ShaderCanvas fragment={fragment} colors={["#0ea5e9", "#6366f1", "#f0abfc"]} />
    </div>
  )
}
