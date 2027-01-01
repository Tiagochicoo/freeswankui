import type { Doc } from "../doc-types"

export default {
  usage: `import { RadialBars } from "@/components/swank/radial-bars"

<RadialBars title={title} bars={bars} />`,
  api: [
    {
      component: "RadialBars",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "bars", type: "RadialBar[]", description: "Two to five rings, the first on the outside." },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
      ],
    },
  ],
} satisfies Doc
