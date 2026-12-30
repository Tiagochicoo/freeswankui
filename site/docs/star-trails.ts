import type { Doc } from "../doc-types"

export default {
  usage: `import { StarTrails } from "@/components/swank/star-trails"

<section className="relative overflow-hidden">
  <StarTrails />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "StarTrails",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#818cf8\",\"#c4b5fd\",\"#fcd34d\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
