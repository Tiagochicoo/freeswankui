import type { Doc } from "../doc-types"

export default {
  usage: `import { Whirlpool } from "@/components/swank/whirlpool"

<section className="relative overflow-hidden">
  <Whirlpool />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "Whirlpool",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#94a3b8\",\"#38bdf8\",\"#818cf8\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
