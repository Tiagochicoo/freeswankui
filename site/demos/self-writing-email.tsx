import { SelfWritingEmail } from "@/components/swank/self-writing-email"

export default function Demo() {
  return (
    <SelfWritingEmail
      className="max-w-md"
      contacts={[{ name: "Julia Stone" }, { name: "Tom Reed" }, { name: "Ana Beck" }]}
      defaultTo={["Julia Stone"]}
      subject="Your spring order"
      body={
        "Hi {first name},\n\nThe {product} you asked about is back in stock. We can hold one for you until {date}.\n\nShall I set it aside?\n\nMina"
      }
      fields={{ "first name": "Julia", product: "linen apron", date: "Friday" }}
      onSend={() => {}}
    />
  )
}
