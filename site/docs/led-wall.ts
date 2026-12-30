import type { Doc } from "../doc-types"

export default {
  usage: `import { LedWall } from "@/components/swank/led-wall"

<section className="relative overflow-hidden">
  <LedWall />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "LedWall",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#7c3aed\",\"#d946ef\",\"#fbcfe8\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
