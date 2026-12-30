import { OfferCountdown } from "@/components/swank/blocks/offer-countdown"

const ends = Date.now() + 2 * 86400000 + 5 * 3600000 + 42 * 60000
export default function Demo() {
  return (
    <OfferCountdown
      title="Lamps are lighter this week"
      text="A third off every reading lamp, because the evenings are getting long again."
      ends={ends}
      sold={0.68}
      action={{ label: "Pick a lamp", href: "#lamps" }}
      kind="lamp"
      color="#c9562f"
    />
  )
}
