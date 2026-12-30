import type { Doc } from "../doc-types"

export default {
  usage: `import { ThreadRibbons } from "@/components/swank/thread-ribbons"

<section className="relative overflow-hidden">
  <ThreadRibbons />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "ThreadRibbons",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#3b82f6\",\"#a855f7\",\"#f9a8d4\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
