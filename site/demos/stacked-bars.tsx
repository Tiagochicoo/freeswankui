import { Badge } from "@/components/swank/badge"
import { Panel, PanelHeader } from "@/components/swank/panel"
import { StackedBars } from "@/components/swank/stacked-bars"

export default function Demo() {
  return (
    <Panel className="w-full">
      <PanelHeader title="Balance by month" description="$75k in December, up from $44k in July" action={<Badge tone="green">+70%</Badge>} />
      <StackedBars
        className="px-4 pb-4"
        title="Balance by month"
        labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
        format={(value) => `$${value}k`}
        series={[
          { label: "Checking", values: [22, 25, 21, 28, 31, 35] },
          { label: "Savings", values: [14, 15, 18, 19, 22, 24] },
          { label: "Investments", values: [8, 9, 9, 12, 13, 16] },
        ]}
      />
    </Panel>
  )
}
