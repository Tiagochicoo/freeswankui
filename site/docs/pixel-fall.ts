import type { Doc } from "../doc-types"

export default {
  usage: `import { PixelFall } from "@/components/swank/pixel-fall"

<section className="relative overflow-hidden">
  <PixelFall />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "PixelFall",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#ec4899\",\"#a855f7\",\"#6366f1\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
