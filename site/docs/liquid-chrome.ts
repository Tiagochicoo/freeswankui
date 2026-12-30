import type { Doc } from "../doc-types"

export default {
  usage: `import { LiquidChrome } from "@/components/swank/liquid-chrome"

<section className="relative overflow-hidden">
  <LiquidChrome />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "LiquidChrome",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#0c0c12\",\"#8b8ba3\",\"#ffffff\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
