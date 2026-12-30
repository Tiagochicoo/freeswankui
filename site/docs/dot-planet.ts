import type { Doc } from "../doc-types"

export default {
  usage: `import { DotPlanet } from "@/components/swank/dot-planet"

<section className="relative overflow-hidden">
  <DotPlanet />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "DotPlanet",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#818cf8\",\"#38bdf8\",\"#c084fc\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
