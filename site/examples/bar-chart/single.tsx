import { BarChart } from "@/components/swank/bar-chart"

const data = [["Q1", 12400], ["Q2", 18900], ["Q3", 16200], ["Q4", 23800]].map(([label, primary]) => ({ label: String(label), primary: Number(primary) }))

export default function Example() {
  return <BarChart title="Sales by quarter" primaryLabel="Sales" data={data} format={(value) => `$${value / 1000}k`} />
}
