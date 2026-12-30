import { BreakdownChart } from "@/components/swank/breakdown-chart"

const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
export default function Demo() {
  return (
    <BreakdownChart
      title="Orders by channel"
      labels={labels}
      measures={[
        {
          label: "Orders",
          format: (v) => v.toLocaleString("en-US"),
          series: [
            { label: "Store", values: [40, 52, 48, 61, 70, 82, 64] },
            { label: "Online", values: [31, 35, 42, 39, 51, 60, 55] },
            { label: "Phone", values: [8, 6, 9, 7, 11, 5, 4] },
          ],
        },
        {
          label: "Sales",
          format: (v) => `$${v.toLocaleString("en-US")}`,
          series: [
            { label: "Store", values: [820, 1010, 960, 1250, 1490, 1720, 1300] },
            { label: "Online", values: [900, 1040, 1210, 1130, 1500, 1810, 1620] },
            { label: "Phone", values: [210, 160, 240, 190, 300, 140, 110] },
          ],
        },
      ]}
    />
  )
}
