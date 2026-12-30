import { StackedBars } from "@/components/swank/stacked-bars"

export default function Demo() {
  return (
    <StackedBars
      title="Balance by month"
      labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
      format={(value) => `$${value}k`}
      series={[
        { label: "Checking", values: [22, 25, 21, 28, 31, 35] },
        { label: "Savings", values: [14, 15, 18, 19, 22, 24] },
        { label: "Investments", values: [8, 9, 9, 12, 13, 16] },
      ]}
    />
  )
}
