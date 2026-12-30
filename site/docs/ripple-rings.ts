import type { Doc } from "../doc-types"

export default {
  usage: `import { RippleRings } from "@/components/swank/ripple-rings"

<section className="relative overflow-hidden">
  <RippleRings />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "RippleRings",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#6366f1\",\"#38bdf8\",\"#a5f3fc\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
