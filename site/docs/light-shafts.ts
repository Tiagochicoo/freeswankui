import type { Doc } from "../doc-types"

export default {
  usage: `import { LightShafts } from "@/components/swank/light-shafts"

<section className="relative overflow-hidden">
  <LightShafts />
  <div className="relative">Your content</div>
</section>`,
  examples: [
    { file: "slanted", title: "Slanted", description: "Diagonal strips with one sharp side, like sun through a blind." },
  ],
  api: [
    {
      component: "LightShafts",
      props: [
        { name: "slanted", type: "boolean", default: "false", description: "Slides strips of light past at an angle instead of fanning them out." },
        { name: "colors", type: "[string, string, string]", description: "Three CSS colors. The fan comes in violet and the slanted strips in slate and indigo." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
