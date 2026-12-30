import { StatCard, StatGroup } from "@/components/swank/stat-card"

export default function Demo() {
  return (
    <StatGroup className="w-full">
      <StatCard label="Revenue" value="$48,210.50" change={8.2} comparison="vs. last month" trend={[3, 4, 4, 6, 5, 8]} />
      <StatCard label="Refunds" value="$1,204.00" change={3.1} comparison="vs. last month" trend={[2, 3, 2, 4, 4, 5]} invert />
    </StatGroup>
  )
}
