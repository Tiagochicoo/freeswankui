import { Panel, PanelHeader } from "@/components/swank/panel"
import { RoundedPie } from "@/components/swank/rounded-pie"

export default function Demo() {
  return (
    <Panel className="w-full">
      <PanelHeader title="Where visitors come from" description="Last 30 days, search is still in front" />
      <RoundedPie
        className="px-4 pt-1 pb-6"
        title="Visitors"
        slices={[
          { label: "Search", value: 4820 },
          { label: "Direct", value: 3110 },
          { label: "Social", value: 1940 },
          { label: "Email", value: 1260 },
        ]}
      />
    </Panel>
  )
}
