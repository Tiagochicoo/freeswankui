import { CompactBreakdown } from "@/components/swank/compact-breakdown"

export default function Demo() {
  return (
    <CompactBreakdown
      className="max-w-sm"
      title="Spending"
      periods={["Month", "Quarter"]}
      format={(value) => `$${value.toLocaleString("en-US")}`}
      parts={[
        { label: "Ingredients", values: { Month: 4820, Quarter: 12100 } },
        { label: "Rent", values: { Month: 3200, Quarter: 9600 } },
        { label: "Marketing", values: { Month: 1140, Quarter: 10900 } },
        { label: "Repairs", values: { Month: 640, Quarter: 1900 } },
      ]}
    />
  )
}
