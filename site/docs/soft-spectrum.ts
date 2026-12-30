import type { Doc } from "../doc-types"

export default {
  usage: `import { SoftSpectrum } from "@/components/swank/soft-spectrum"

<section className="relative overflow-hidden">
  <SoftSpectrum />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "SoftSpectrum",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#fb923c\",\"#f472b6\",\"#818cf8\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
