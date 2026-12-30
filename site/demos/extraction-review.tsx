import { ExtractionReview } from "@/components/swank/extraction-review"

export default function Demo() {
  return (
    <ExtractionReview
      className="max-w-3xl"
      file="cedar-mill-invoice.pdf"
      fields={[
        { id: "1", label: "Supplier", value: "Cedar Mill", quote: "**Cedar Mill** Ltd, 14 River Road", page: 1, sure: 0.98 },
        { id: "2", label: "Total", value: "$1,240.00", quote: "Total due **$1,240.00** including tax", page: 1, sure: 0.96 },
        {
          id: "3",
          label: "Due date",
          value: "2026-12-01",
          quote: "Please pay by **12/01/2027** by bank transfer. Sent on December 28.",
          page: 2,
          sure: 0.52,
        },
        { id: "4", label: "Reference", value: "CM-8841", quote: "Use the reference **CM-8841** with your payment.", page: 2, sure: 0.88 },
      ]}
    />
  )
}
