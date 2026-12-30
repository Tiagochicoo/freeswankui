import type { Doc } from "../doc-types"

export default {
  usage: `import { Swell } from "@/components/swank/swell"

<section className="relative overflow-hidden">
  <Swell />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "Swell",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#4f46e5\",\"#60a5fa\",\"#e0f2fe\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
