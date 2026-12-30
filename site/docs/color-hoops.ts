import type { Doc } from "../doc-types"

export default {
  usage: `import { ColorHoops } from "@/components/swank/color-hoops"

<section className="relative overflow-hidden">
  <ColorHoops />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "ColorHoops",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#f43f5e\",\"#a855f7\",\"#3b82f6\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
