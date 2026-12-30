import { LineChart } from "@/components/swank/line-chart"

const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
export default function Demo() {
  return (
    <LineChart
      legend
      title="Revenue by month"
      labels={labels}
      format={(value) => `$${value}k`}
      series={[
        { label: "This year", values: [18, 22, 21, 27, 31, 29, 36, 41, 39, 46, 52, 58] },
        { label: "Last year", dashed: true, color: "var(--muted-foreground)", values: [15, 17, 19, 20, 22, 25, 26, 28, 31, 33, 36, 38] },
      ]}
    />
  )
}
