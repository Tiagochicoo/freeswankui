import { EmailDraft } from "@/components/swank/email-draft"

export default function Demo() {
  return (
    <EmailDraft
      className="max-w-md"
      to="Julia Stone"
      recipients={["Julia Stone", "Tom Reed"]}
      subject="Your December order"
      attachment="receipt-4821.pdf"
      onSend={() => {}}
      versions={{
        Friendly:
          "Hi Julia,\n\nThanks for your patience! Your order left our bakery this morning and should be with you by Friday. The receipt is attached.\n\nMina",
        Formal:
          "Dear Julia,\n\nYour order was dispatched this morning. Delivery is expected by Friday. Please find the receipt attached.\n\nKind regards,\nMina Okoye",
      }}
    />
  )
}
