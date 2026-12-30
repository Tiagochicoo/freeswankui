import type { Doc } from "../doc-types"

export default {
  usage: `import { Pinwheel } from "@/components/swank/pinwheel"

<section className="relative overflow-hidden">
  <Pinwheel />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "Pinwheel",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#312e81\",\"#6366f1\",\"#e0e7ff\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
