import type { Doc } from "../doc-types"

export default {
  usage: `import { PixelChart } from "@/components/swank/pixel-chart"

<PixelChart title={title} data={data} />`,
  api: [
    {
      component: "PixelChart",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "data", type: "{ label: string; value: number }[]", description: "The points to draw." },
        { name: "format", type: "(value: number) => string", description: "Squares per column." },
      ],
    },
  ],
} satisfies Doc
