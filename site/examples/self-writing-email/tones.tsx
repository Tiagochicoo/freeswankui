import { SelfWritingEmail } from "@/components/swank/self-writing-email"

export default function Example() {
  return (
    <SelfWritingEmail
      className="max-w-md"
      animate={false}
      undoSeconds={4}
      contacts={[{ name: "Julia Stone" }, { name: "Tom Reed" }]}
      defaultTo={["Julia Stone"]}
      subject="Your December order"
      attachments={[{ name: "receipt-4821.pdf" }]}
      onSend={() => {}}
      onDiscard={() => {}}
      versions={{
        Friendly: "Hi Julia,\n\nThanks for your patience! Your order left our bakery this morning and should be with you by Friday. The receipt is attached.\n\nMina",
        Formal: "Dear Julia,\n\nYour order was dispatched this morning. Delivery is expected by Friday. Please find the receipt attached.\n\nKind regards,\nMina Okoye",
      }}
    />
  )
}
