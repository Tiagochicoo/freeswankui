import * as React from "react"

import { Panel, PanelHeader } from "@/components/swank/panel"
import { Spreadsheet } from "@/components/swank/spreadsheet"

export default function Demo() {
  const [rows, setRows] = React.useState([
    ["Flour, 25 kg", "18", "24.50", "Northfield"],
    ["Butter, 10 kg", "12", "68.00", "Dairy Lane"],
    ["Sea salt, 5 kg", "4", "9.20", "Northfield"],
    ["Rye, 25 kg", "9", "28.75", "Northfield"],
    ["Yeast, 1 kg", "30", "6.10", "Baker Supply"],
    ["Olive oil, 5 l", "6", "41.00", "Dairy Lane"],
    ["Seeds, 3 kg", "14", "11.40", "Baker Supply"],
  ])
  const worth = rows.reduce((sum, row) => sum + (Number(row[1]) || 0) * (Number(row[2]) || 0), 0)
  return (
    <Panel className="w-full overflow-hidden">
      <PanelHeader
        className="border-b border-border/70"
        title="Stock list"
        description={`${rows.filter((row) => row[1] && Number(row[1]) < 5).length} running low`}
        action={
          <p className="text-lg font-semibold tracking-[-0.02em] tabular-nums">${worth.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
        }
      />
      <Spreadsheet
        label="Stock list"
        columns={["Item", "In stock", "Unit price", "Supplier"]}
        canAddRows
        numeric={[1, 2]}
        rows={rows}
        onRowsChange={setRows}
        cellClass={(_, c, value) => (c === 1 && Number(value) < 5 && value ? "text-red-700 dark:text-red-400 font-medium" : undefined)}
      />
    </Panel>
  )
}
