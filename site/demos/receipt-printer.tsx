import { ReceiptPrinter } from "@/components/swank/receipt-printer"

export default function Demo() {
  return (
    <ReceiptPrinter
      title="Corner Cafe"
      heading="Sat 9:41, table 6"
      lines={[{ label: "Flat white", note: "x2", value: "6.80" }, { label: "Almond cake", value: "4.10" }, { label: "Orange juice", value: "2.90" }]}
      total={{ label: "Total", value: "$13.80" }}
      code="0482-7719"
      note="See you tomorrow"
    />
  )
}
