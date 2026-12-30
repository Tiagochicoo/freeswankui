import { Badge } from "@/components/swank/badge"
import { Panel } from "@/components/swank/panel"
import { PixelChart } from "@/components/swank/pixel-chart"

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
export default function Demo() {
  return (
    <Panel className="relative w-full p-4">
      <Badge tone="green" className="absolute top-5 right-4">
        3.8x in a year
      </Badge>
      <PixelChart
        title="new users"
        data={[210, 260, 240, 330, 380, 360, 450, 520, 490, 610, 680, 790].map((value, i) => ({ value, label: months[i] }))}
      />
    </Panel>
  )
}
