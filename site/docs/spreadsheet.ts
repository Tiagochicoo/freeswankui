import type { Doc } from "../doc-types"

export default {
  usage: `import { Spreadsheet } from "@/components/swank/spreadsheet"

<Spreadsheet label={label} columns={columns} rows={rows} onRowsChange={onRowsChange} />`,
  api: [
    {
      component: "Spreadsheet",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "columns", type: "string[]", description: "The columns, in order." },
        { name: "rows", type: "string[][]", description: "The rows to show." },
        { name: "onRowsChange", type: "(rows: string[][]) => void", description: "Required." },
        {
          name: "cellClass",
          type: "(row: number, column: number, value: string) => string | undefined",
          description: "Return classes for a cell, for example to mark a change.",
        },
        { name: "numeric", type: "number[]", description: "Columns that line up to the right." },
        { name: "readOnly", type: "boolean", description: "" },
      ],
    },
  ],
} satisfies Doc
