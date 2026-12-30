import type { Doc } from "../doc-types"

export default {
  usage: `import { HalftoneSpin } from "@/components/swank/halftone-spin"

<section className="relative overflow-hidden">
  <HalftoneSpin />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "HalftoneSpin",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#db2777\",\"#f472b6\",\"#7c3aed\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
