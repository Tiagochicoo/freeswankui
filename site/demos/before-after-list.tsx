import { BeforeAfterList } from "@/components/swank/before-after-list"

export default function Demo() {
  return (
    <BeforeAfterList
      className="max-w-md"
      title="What changed"
      since="Since last Monday"
      rows={[
        { label: "New customers", value: "214", change: 12, trend: [3, 4, 4, 5, 7, 8] },
        { label: "Reply time", value: "1h 20m", change: -18, invert: true, trend: [9, 8, 8, 6, 5, 4] },
        { label: "Refunds", value: "$1,204", change: 6, invert: true, trend: [2, 3, 2, 4, 4, 5] },
        { label: "Open tickets", value: "38", change: 0, invert: true, trend: [5, 5, 6, 5, 5, 5] },
      ]}
    />
  )
}
