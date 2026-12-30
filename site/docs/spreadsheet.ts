import type { Doc } from "../doc-types"

export default {
  usage: `import { Spreadsheet } from "@/components/swank/spreadsheet"

const [rows, setRows] = React.useState([["Flour", "18"], ["Butter", "24"]])

<Spreadsheet canAddRows label="Orders" columns={["Item", "Amount"]} numeric={[1]} rows={rows} onRowsChange={setRows} />`,
  api: [
    {
      component: "Spreadsheet",
      props: [
        { name: "label", type: "string", description: "Names the sheet for screen readers." },
        { name: "columns", type: "string[]", description: "The headings, in order." },
        { name: "rows", type: "string[][]", description: "The cells, row by row." },
        { name: "onRowsChange", type: "(rows: string[][]) => void", description: "Called with all rows after an edit, paste, cut, undo or redo." },
        {
          name: "cellClass",
          type: "(row: number, column: number, value: string) => string | undefined",
          description: "Return classes for a cell, for example to mark a change.",
        },
        { name: "numeric", type: "number[]", description: "Columns that line up to the right." },
        { name: "readOnly", type: "boolean", default: "false", description: "Turns off editing. Selecting and copying still work." },
        {
          name: "canAddRows",
          type: "boolean",
          default: "false",
          description: "Adds a button for a new row, and lets a paste run past the last one.",
        },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Moves. Hold Shift to select, or Ctrl to jump to the edge." },
    { keys: "Enter, or any letter", action: "Edits the cell." },
    { keys: "Tab", action: "Moves to the next cell, and leaves the sheet at the end." },
    { keys: "Home, End", action: "Goes to the first or last column." },
    { keys: "Delete", action: "Clears the selection." },
    { keys: "Ctrl C, X, V", action: "Copies, cuts and pastes, also to and from other apps." },
    { keys: "Ctrl Z, Shift Ctrl Z", action: "Undoes and redoes." },
    { keys: "Esc", action: "Drops the edit." },
  ],
} satisfies Doc
