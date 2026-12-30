import type { Doc } from "../doc-types"

export default {
  usage: `import { RidgeLines } from "@/components/swank/ridge-lines"

<section className="relative overflow-hidden">
  <RidgeLines />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "RidgeLines",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#a1a1aa\",\"#818cf8\",\"#e879f9\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
