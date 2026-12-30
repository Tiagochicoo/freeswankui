import { StatCard, StatGroup } from "@/components/swank/stat-card"

const months = ["July", "August", "September", "October", "November", "December"]
const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" })

export default function Demo() {
  return (
    <StatGroup className="w-full">
      <StatCard
        label="Revenue"
        value="$48,210.50"
        change={8.2}
        comparison="vs. last month"
        trend={[36120, 38240.75, 38900, 43560.2, 44557, 48210.5]}
        formatTrend={money}
        trendLabels={months}
      />
      <StatCard
        label="Refunds"
        value="$1,204.00"
        change={3.1}
        comparison="vs. last month"
        trend={[980, 1064, 942, 1130, 1168, 1204]}
        formatTrend={money}
        trendLabels={months}
        invert
      />
    </StatGroup>
  )
}
