import { RadarChart } from "@/components/swank/radar-chart"

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <h3 className="mb-2 text-sm font-semibold">Trail shoes, tested</h3>
      <RadarChart
        title="Trail shoe scores"
        axes={["Grip", "Comfort", "Weight", "Drying", "Price", "Wear"]}
        series={[
          { name: "Fell Runner", values: [92, 70, 64, 80, 48, 86] },
          { name: "Day Hiker", values: [66, 90, 82, 52, 84, 60] },
        ]}
      />
    </div>
  )
}
