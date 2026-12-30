import { CheckoutFlow } from "@/components/swank/blocks/checkout-flow"

export default function Demo() {
  return (
    <CheckoutFlow
      onPay={() => new Promise((done) => setTimeout(done, 1200))}
      lines={[
        { name: "Quiet clock", note: "Plum", price: 62, count: 1, kind: "clock", color: "#7a5c94" },
        { name: "Trail bottle", note: "Lake", price: 29, count: 2, kind: "bottle", color: "#5b86a8" },
      ]}
      options={[
        { id: "slow", label: "By cargo bike", text: "Four to six days", price: 0 },
        { id: "fast", label: "By night train", text: "The day after tomorrow", price: 9 },
        { id: "pick", label: "Fetch it yourself", text: "Ready in two hours, Mill Lane 4", price: 0 },
      ]}
    />
  )
}
