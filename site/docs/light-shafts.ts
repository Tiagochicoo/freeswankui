import type { Doc } from "../doc-types"

export default {
  usage: `import { LightShafts } from "@/components/swank/light-shafts"

<section className="relative overflow-hidden">
  <LightShafts />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "LightShafts",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#6d28d9\",\"#a78bfa\",\"#ddd6fe\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
