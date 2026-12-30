import type { Doc } from "../doc-types"

export default {
  usage: `import { GridFloor } from "@/components/swank/grid-floor"

<section className="relative overflow-hidden">
  <GridFloor />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "GridFloor",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#ec4899\",\"#a855f7\",\"#818cf8\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
