import type { Doc } from "../doc-types"

export default {
  usage: `import { DotSwell } from "@/components/swank/dot-swell"

<section className="relative overflow-hidden">
  <DotSwell />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "DotSwell",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#6366f1\",\"#22d3ee\",\"#a78bfa\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
