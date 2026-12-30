import type { Doc } from "../doc-types"

export default {
  usage: `import { NightRoad } from "@/components/swank/night-road"

<section className="relative overflow-hidden">
  <NightRoad />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "NightRoad",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#f8fafc\",\"#fbbf24\",\"#ef4444\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
