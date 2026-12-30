import type { Doc } from "../doc-types"

export default {
  usage: `import { ToothChart } from "@/components/swank/tooth-chart"

<ToothChart value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "ToothChart",
      props: [
        {
          name: "value",
          type: "ToothRecord",
          description: 'Marks by FDI tooth number, such as { "16": [{ finding: "decay", surfaces: ["biting"] }] }.',
        },
        { name: "onValueChange", type: "(value: ToothRecord) => void", description: "Called with the new value." },
        {
          name: "numbering",
          type: '"fdi" | "universal"',
          default: '"fdi"',
          description: "How teeth are numbered on screen. The value always uses FDI numbers.",
        },
        { name: "readOnly", type: "boolean", description: "Hides the tools and only shows the chart." },
      ],
    },
  ],
} satisfies Doc
