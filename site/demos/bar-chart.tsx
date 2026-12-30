import { BarChart } from "@/components/swank/bar-chart"
import { Panel, PanelHeader } from "@/components/swank/panel"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const now = [3240, 4110, 3860, 5230, 4720, 2810, 6040]
const before = [2830, 3520, 4010, 4390, 3940, 3020, 4210]

export default function Demo() {
  return (
    <Panel className="w-full">
      <PanelHeader
        title="Visits by day"
        description="Sunday was the best day of the week"
        action={<p className="text-xl font-semibold tracking-[-0.03em] tabular-nums">30,010</p>}
      />
      <BarChart
        legend
        className="px-4 pb-4"
        title="Visits by day"
        primaryLabel="This week"
        secondaryLabel="Last week"
        data={days.map((label, i) => ({ label, primary: now[i], secondary: before[i] }))}
      />
    </Panel>
  )
}
