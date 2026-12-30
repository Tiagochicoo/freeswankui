import type { Doc } from "../doc-types"

export default {
  usage: `import { RoundedPie } from "@/components/swank/rounded-pie"

<RoundedPie title={title} slices={slices} />`,
  api: [
    {
      component: "RoundedPie",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "slices", type: "{ label: string; value: number; color?: string }[]", description: "Required." },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
      ],
    },
  ],
} satisfies Doc
