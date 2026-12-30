import { DecisionCard } from "@/components/swank/decision-card"

export default function Demo() {
  return (
    <DecisionCard
      className="w-full max-w-md"
      agent="Quill"
      question="How should the reply to Tom start?"
      options={[
        {
          label: "Say sorry first",
          detail: "Warm, then the facts.",
          suggested: true,
          preview: "Hi Tom, I'm sorry your order is late. Here is where it is right now.",
        },
        { label: "Go straight to the facts", detail: "Short and clear.", preview: "Hi Tom, your order left Porto today and arrives on Friday." },
        { label: "Offer a refund", detail: "It costs $86.40.", preview: "Hi Tom, your order is late, so we can refund it today if you like." },
      ]}
    />
  )
}
