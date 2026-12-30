import type { Doc } from "../doc-types"

export default {
  usage: `import { DataTable } from "@/components/swank/data-table"

const [selected, setSelected] = React.useState<Set<string>>(new Set())

<DataTable
  label="Plans"
  noun="plans"
  rows={plans}
  getRowId={(row) => row.name}
  getRowLabel={(row) => row.name}
  selected={selected}
  onSelectedChange={setSelected}
  columns={[
    { id: "name", header: "Plan", cell: (row) => row.name, sortValue: (row) => row.name },
    { id: "price", header: "Price", cell: (row) => \`$\${row.price}\`, sortValue: (row) => row.price, align: "end" },
  ]}
/>`,
  examples: [
    { file: "paging", title: "Paging", description: "Page buttons appear when the rows need more than one page." },
    { file: "empty", title: "Empty", description: "Say what to do next when there are no rows." },
  ],
  api: [
    {
      component: "DataTable",
      props: [
        { name: "label", type: "string", description: "Names the table for screen readers." },
        { name: "rows", type: "Row[]", description: "The rows, already filtered." },
        { name: "columns", type: "Column<Row>[]", description: "What to show. See below." },
        { name: "getRowId", type: "(row: Row) => string", description: "A stable id for each row." },
        { name: "getRowLabel", type: "(row: Row) => string", description: "Names the row's checkbox." },
        { name: "selected", type: "ReadonlySet<string>", description: "Ids of the chosen rows." },
        { name: "onSelectedChange", type: "(selected: Set<string>) => void", description: "Runs when the selection changes." },
        { name: "noun", type: "string", default: `"rows"`, description: "Used in the count under the table." },
        { name: "defaultPageSize", type: `"10" | "15" | "25"`, default: `"15"`, description: "Rows per page to start with." },
        { name: "empty", type: "React.ReactNode", default: `"Nothing matches these filters."`, description: "Shown when there are no rows." },
        { name: "defaultSort", type: "{ id: string; desc?: boolean }", description: "The order to start with." },
        { name: "loading", type: "boolean", default: "false", description: "Draws placeholder rows while the first page is on its way." },
        { name: "actions", type: "React.ReactNode", description: "Buttons for the chosen rows. They show while something is selected." },
        { name: "maxHeight", type: "number", description: "Most height in pixels before the rows scroll under the header." },
        { name: "pinFirst", type: "boolean", default: "false", description: "Keeps the first column in view while the others scroll sideways." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
    {
      component: "Column",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "header", type: "string", description: "The column's title." },
        { name: "cell", type: "(row: Row) => React.ReactNode", description: "Draws the cell." },
        {
          name: "sortValue",
          type: "(row: Row) => string | number | null | undefined",
          description: "Add it to make the column sortable. Empty values go last.",
        },
        { name: "icon", type: "React.ReactNode", description: "Shown before the title." },
        { name: "align", type: `"start" | "end"`, default: `"start"`, description: "Use end for numbers." },
        { name: "className", type: "string", description: "Extra classes for the column's cells." },
      ],
    },
  ],
  keyboard: [
    { keys: "↑ ↓", action: "Moves between row checkboxes." },
    { keys: "Shift + click", action: "Chooses every row in between." },
  ],
} satisfies Doc
