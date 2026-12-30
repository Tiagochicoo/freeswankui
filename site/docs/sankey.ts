import type { Doc } from "../doc-types"

export default {
  usage: `import { Sankey } from "@/components/swank/sankey"

<Sankey
  label="Where sign-ups come from"
  nodes={[
    { id: "ads", label: "Ads", column: 0 },
    { id: "trial", label: "Trial", column: 1, tone: "green" },
  ]}
  links={[{ from: "ads", to: "trial", value: 420 }]}
/>`,
  api: [
    {
      component: "Sankey",
      props: [
        { name: "label", type: "string", description: "Names the chart for screen readers." },
        {
          name: "nodes",
          type: "{ id: string; label: string; column: number; tone?: Tone; detail?: string }[]",
          description: "The bars. Columns count from 0.",
        },
        { name: "links", type: "{ from: string; to: string; value: number }[]", description: "The bands between them." },
        { name: "height", type: "number", description: "Least height in pixels. It grows when a column has many nodes." },
        { name: "format", type: "(value: number) => string", description: "Turns a number into its label." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
  keyboard: [{ keys: "Tab", action: "Moves to the next node and traces what flows in and out of it." }],
} satisfies Doc
