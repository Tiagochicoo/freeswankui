import type { Doc } from "../doc-types"

export default {
  usage: `import { HexLamp } from "@/components/swank/hex-lamp"

<section className="relative overflow-hidden">
  <HexLamp />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "HexLamp",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#6366f1\",\"#818cf8\",\"#c7d2fe\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
