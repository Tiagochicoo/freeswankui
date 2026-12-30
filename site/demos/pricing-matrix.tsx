import { PricingMatrix } from "@/components/swank/blocks/pricing-matrix"

export default function Demo() {
  return (
    <PricingMatrix
      plans={[
        { name: "Solo", price: "$0", action: { label: "Start", href: "#solo" } },
        { name: "Duo", price: "$12 a month", best: true, action: { label: "Pick Duo", href: "#duo" } },
        { name: "Orchestra", price: "$80 a month", action: { label: "Pick Orchestra", href: "#orchestra" } },
      ]}
      groups={[
        {
          title: "Recording",
          rows: [
            { label: "Tracks per song", values: ["4", "32", "No limit"] },
            { label: "Longest take", hint: "Per track", values: ["5 min", "60 min", "4 hours"] },
            { label: "Noise removal", values: [false, true, true] },
          ],
        },
        {
          title: "Playing together",
          rows: [
            { label: "People in a session", values: ["1", "2", "120"] },
            { label: "Live sheet music", values: [false, true, true] },
            { label: "Conductor view", values: [false, false, true] },
          ],
        },
      ]}
    />
  )
}
