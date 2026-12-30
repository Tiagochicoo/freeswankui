import { ThresholdBars } from "@/components/swank/threshold-bars"

export default function Demo() {
  return (
    <ThresholdBars
      className="max-w-sm p-4"
      height={120}
      title="Kiln load"
      note="Limit 80%"
      limit={80}
      format={(value) => `${value}%`}
      data={[
        ["Mon", 42],
        ["Tue", 55],
        ["Wed", 63],
        ["Thu", 88],
        ["Fri", 94],
        ["Sat", 30],
        ["Sun", 22],
        ["Mon", 48],
        ["Tue", 71],
      ].map(([label, value]) => ({ label: String(label), value: Number(value), off: String(label).startsWith("S") }))}
    />
  )
}
