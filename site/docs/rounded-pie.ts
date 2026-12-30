import type { Doc } from "../doc-types"

export default {
  usage: `import { RoundedPie } from "@/components/swank/rounded-pie"

<RoundedPie
  title="Visitors"
  slices={[
    { label: "Search", value: 4820 },
    { label: "Direct", value: 3110 },
  ]}
/>`,
  api: [
    {
      component: "RoundedPie",
      props: [
        { name: "title", type: "string", description: "Sits under the sum in the middle." },
        {
          name: "slices",
          type: "{ label: string; value: number; color?: string }[]",
          description: "Each slice keeps its color when others go away.",
        },
        { name: "most", type: "number", default: "6", description: "Slices past this number are added up into one called Other." },
        { name: "format", type: "(value: number) => string", default: "1,234", description: "Turns a number into its label." },
        { name: "...props", type: `React.ComponentProps<"figure">`, description: "Everything a figure takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Reads the item before or after." },
    { keys: "Home, End", action: "Reads the first or last item." },
    { keys: "Esc", action: "Closes the readout." },
  ],
} satisfies Doc
