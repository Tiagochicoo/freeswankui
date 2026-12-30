import { ReceiptPrinter } from "@/components/swank/receipt-printer"

export default function Demo() {
  return (
    <ReceiptPrinter
      title="Corner Cafe"
      lines={[{ label: "Flat white", value: "3.40" }, { label: "Almond cake", value: "4.10" }, { label: "Orange juice", value: "2.90" }]}
      total={{ label: "Total", value: "10.40" }}
      note="See you tomorrow"
    />
  )
}
