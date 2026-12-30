import type { Doc } from "../doc-types"

export default {
  usage: `import { ShaderCanvas } from "@/components/swank/shader-canvas"

const fragment = \`
vec4 draw(vec2 uv, vec2 p) {
  return glow(ramp(uv.x), fbm(p * 2. + uTime * .1));
}\`

<ShaderCanvas fragment={fragment} colors={["#0ea5e9", "#6366f1", "#f0abfc"]} />`,
  api: [
    {
      component: "ShaderCanvas",
      props: [
        { name: "fragment", type: "string", description: "GLSL that defines vec4 draw(vec2 uv, vec2 p) and returns a premultiplied color. noise, fbm, turn, ramp, glow and solid are ready to use, with uTime, uSize, uPointer, uHover and uDark." },
        { name: "colors", type: "[string, string, string]", default: "[\"#6366f1\",\"#a855f7\",\"#f0abfc\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "uniforms", type: "Record<string, number>", description: "Your own float uniforms. Declare them in the fragment." },
        { name: "maxPixels", type: "number", default: "900000", description: "The most pixels it draws. Larger boxes are drawn smaller and scaled up." },
        { name: "className", type: "string", description: "Classes for the canvas." },
      ],
    },
  ],
} satisfies Doc
