import { Panel, PanelHeader } from "@/components/swank/panel"
import { Sankey } from "@/components/swank/sankey"

export default function Demo() {
  return (
    <Panel className="w-full">
      <PanelHeader title="Where visitors go" description="1,040 visits today, 31% ended in a purchase" />
      <Sankey
        className="px-4 pb-4"
        label="Where visitors go"
        nodes={[
          { id: "s", label: "Search", column: 0 },
          { id: "m", label: "Email", column: 0, tone: "violet" },
          { id: "o", label: "Social", column: 0, tone: "amber" },
          { id: "h", label: "Home page", column: 1, tone: "blue" },
          { id: "p", label: "Product page", column: 1, tone: "violet" },
          { id: "b", label: "Bought", column: 2, tone: "green" },
          { id: "l", label: "Left", column: 2, tone: "gray" },
        ]}
        links={[
          { from: "s", to: "h", value: 420 },
          { from: "s", to: "p", value: 260 },
          { from: "m", to: "p", value: 210 },
          { from: "o", to: "h", value: 150 },
          { from: "h", to: "b", value: 90 },
          { from: "h", to: "l", value: 480 },
          { from: "p", to: "b", value: 230 },
          { from: "p", to: "l", value: 240 },
        ]}
      />
    </Panel>
  )
}
