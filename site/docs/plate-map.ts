import type { Doc } from "../doc-types"

export default {
  usage: `import { PlateMap } from "@/components/swank/plate-map"

<PlateMap samples={samples} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "PlateMap",
      props: [
        { name: "samples", type: "PlateSample[]", description: "What can go in a well." },
        {
          name: "value",
          type: "Record<string, PlateWell>",
          description: 'What is in each well, by name, such as { A1: { sample: "x", strength: 10 } }.',
        },
        { name: "onValueChange", type: "(value: Record<string, PlateWell>) => void", description: "Called with the new value." },
        { name: "rows", type: "number", default: "8", description: "The rows to show." },
        { name: "columns", type: "number", default: "12", description: "The columns, in order." },
        { name: "unit", type: "string", default: '"µM"', description: 'The unit of the strength, such as "µM".' },
      ],
    },
  ],
} satisfies Doc
