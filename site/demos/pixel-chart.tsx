import { PixelChart } from "@/components/swank/pixel-chart"

export default function Demo() {
  return (
    <PixelChart
      title="new users"
      data={[210, 260, 240, 330, 380, 360, 450, 520, 490, 610, 680, 790].map((value, i) => ({
        value,
        label: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
      }))}
    />
  )
}
