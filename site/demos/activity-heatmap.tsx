import { ActivityHeatmap } from "@/components/swank/activity-heatmap"
import { Panel } from "@/components/swank/panel"

const hours = Array.from({ length: 24 }, (_, h) => `${h % 12 || 12}${h < 12 ? "am" : "pm"}`)
const rows = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, d) => ({
  label,
  values: hours.map((_, h) =>
    Math.round(
      (Math.exp(-((h - 10) ** 2) / 14) * (d < 5 ? 80 : 25) + Math.exp(-((h - 19) ** 2) / 10) * (d < 5 ? 45 : 75)) *
        (0.75 + ((h * 7 + d * 13) % 10) / 20)
    )
  ),
}))
export default function Demo() {
  return (
    <Panel className="w-full p-4">
      <ActivityHeatmap title="Visits by hour" rows={rows} columns={hours} format={(value) => `${value} visits`} />
    </Panel>
  )
}
