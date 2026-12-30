import type { Doc } from "../doc-types"

export default {
  usage: `import { NorthernVeil } from "@/components/swank/northern-veil"

<section className="relative overflow-hidden">
  <NorthernVeil />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "NorthernVeil",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#22d3ee\",\"#34d399\",\"#818cf8\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
