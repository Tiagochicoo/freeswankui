import * as React from "react"

import { Spreadsheet } from "@/components/swank/spreadsheet"

export default function Demo() {
  const [rows, setRows] = React.useState([
    ["Flour, 25 kg", "18", "24.50", "Northfield"],
    ["Butter, 10 kg", "12", "68.00", "Dairy Lane"],
    ["Sea salt, 5 kg", "4", "9.20", "Northfield"],
    ["Rye, 25 kg", "9", "28.75", "Northfield"],
    ["Yeast, 1 kg", "30", "6.10", "Baker Supply"],
  ])
  return (
    <div className="w-full overflow-hidden rounded-2xl bg-card shadow-xs ring-1 ring-border/70">
      <Spreadsheet
        label="Stock list"
        columns={["Item", "In stock", "Unit price", "Supplier"]}
        numeric={[1, 2]}
        rows={rows}
        onRowsChange={setRows}
        cellClass={(_, c, value) => (c === 1 && Number(value) < 5 && value ? "text-red-700 dark:text-red-400 font-medium" : undefined)}
      />
    </div>
  )
}
