import type { Doc } from "../doc-types"

export default {
  usage: `import { ShapeRipple } from "@/components/swank/shape-ripple"

<section className="relative overflow-hidden">
  <ShapeRipple />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "ShapeRipple",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#fb7185\",\"#fbbf24\",\"#60a5fa\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
