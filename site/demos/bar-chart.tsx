import { BarChart } from "@/components/swank/bar-chart"

export default function Demo() {
  return (
    <BarChart
      title="Visits by day"
      primaryLabel="This week"
      secondaryLabel="Last week"
      data={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, i) => ({ label, primary: [32, 41, 38, 52, 47, 28, 60][i], secondary: [28, 35, 40, 44, 39, 30, 42][i] }))}
    />
  )
}
