import type { Doc } from "../doc-types"

export default {
  usage: `import { StarRush } from "@/components/swank/star-rush"

<section className="relative overflow-hidden">
  <StarRush />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "StarRush",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#a5b4fc\",\"#e879f9\",\"#93c5fd\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
