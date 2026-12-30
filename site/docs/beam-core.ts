import type { Doc } from "../doc-types"

export default {
  usage: `import { BeamCore } from "@/components/swank/beam-core"

<section className="relative overflow-hidden">
  <BeamCore />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "BeamCore",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#4f46e5\",\"#a855f7\",\"#f5d0fe\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
