import type { Doc } from "../doc-types"

export default {
  usage: `import { LivingStar } from "@/components/swank/living-star"

<section className="relative overflow-hidden">
  <LivingStar />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "LivingStar",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#7e22ce\",\"#ec4899\",\"#fde68a\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
