import { FootnoteText } from "@/components/swank/footnote-text"

export default function Demo() {
  return (
    <div className="w-full max-w-3xl">
      <FootnoteText
        sentences={[
          { text: "Returns are free for 30 days after delivery.", source: 0 },
          { text: "Aprons that were washed can only be swapped for store credit.", source: 1 },
          { text: "Refunds reach the card in three to five days.", source: 2 },
          { text: "If the box arrived damaged, we pay for the return either way." },
        ]}
        sources={[
          {
            title: "Returns policy",
            site: "Help center, page 2",
            passage: "Customers can **send items back at no cost within 30 days** of the delivery date.",
          },
          { title: "Care and washing", site: "Product guide", passage: "Linen that **has been washed is exchanged for store credit**, not cash." },
          {
            title: "Payment times",
            site: "Finance notes",
            passage: "Card refunds are sent the same day and **take three to five working days** to show.",
          },
        ]}
      />
    </div>
  )
}
