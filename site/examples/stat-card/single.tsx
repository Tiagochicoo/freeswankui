import { Panel } from "@/components/swank/panel"
import { StatCard } from "@/components/swank/stat-card"

export default function Example() {
  return (
    <Panel className="w-full max-w-64">
      <StatCard label="New customers" value="1,284" change={-2.4} comparison="vs. last week" trend={[9, 8, 8, 6, 7, 5]} />
    </Panel>
  )
}
