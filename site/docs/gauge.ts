import type { Doc } from "../doc-types"

export default {
  usage: `import { Gauge } from "@/components/swank/gauge"

<Gauge
  label="Customer happiness"
  value={82}
  target={75}
  bands={[
    { to: 50, label: "Poor", tone: "red" },
    { to: 70, label: "Fair", tone: "amber" },
    { to: 100, label: "Good", tone: "green" },
  ]}
/>`,
  api: [
    {
      component: "Gauge",
      props: [
        { name: "label", type: "string", description: "What is measured. It shows under the number unless you set a caption or bands." },
        { name: "value", type: "number | null", description: "The score. Leave it null while there is none yet." },
        { name: "min", type: "number", default: "0", description: "The low end." },
        { name: "max", type: "number", default: "100", description: "The high end." },
        { name: "caption", type: "string", description: "A quiet line under the number." },
        {
          name: "bands",
          type: "{ to: number; label: string; tone: Tone }[]",
          description: "Ranges from low to high. The gauge takes the color of the one it is in and shows its name.",
        },
        { name: "target", type: "number", description: "Marks a goal with a dot on the outside." },
        { name: "format", type: "(value: number) => string", default: "String", description: "Turns a number into its label." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
} satisfies Doc
