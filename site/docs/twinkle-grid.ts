import type { Doc } from "../doc-types"

export default {
  usage: `import { TwinkleGrid } from "@/components/swank/twinkle-grid"

<section className="relative overflow-hidden">
  <TwinkleGrid />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "TwinkleGrid",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#6366f1\",\"#8b5cf6\",\"#d946ef\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
