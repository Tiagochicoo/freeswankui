import { SelfWritingEmail } from "@/components/swank/self-writing-email"

export default function Demo() {
  return (
    <SelfWritingEmail
      className="max-w-lg"
      contacts={[{ name: "Julia Stone" }, { name: "Tom Reed" }, { name: "Ana Beck" }]}
      defaultTo={["Julia Stone"]}
      subject="Your spring order"
      attachments={[{ name: "spring-prices.pdf" }]}
      undoSeconds={4}
      versions={{
        Friendly: "Hi {first name},\n\nGood news: the {product} you asked about is back in stock. We can hold one for you until {date}.\n\nShall I set it aside?\n\nMina",
        Formal: "Dear {first name},\n\nThe {product} you enquired about is available again. We can reserve one for you until {date}.\n\nPlease let us know.\n\nMina Okoye",
      }}
      fields={{ "first name": "Julia", product: "linen apron", date: "Friday" }}
      onSend={() => {}}
      onDiscard={() => {}}
    />
  )
}
