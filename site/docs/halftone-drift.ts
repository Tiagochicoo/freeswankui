import type { Doc } from "../doc-types"

export default {
  usage: `import { HalftoneDrift } from "@/components/swank/halftone-drift"

<section className="relative overflow-hidden">
  <HalftoneDrift />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "HalftoneDrift",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#18181b\",\"#52525b\",\"#a1a1aa\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
