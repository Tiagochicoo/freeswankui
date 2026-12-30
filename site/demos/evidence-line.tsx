import { useSteps } from "@/components/swank/elapsed-time"
import { EvidenceLine } from "@/components/swank/evidence-line"

export default function Demo() {
  const [tick] = useSteps(100000, 1200)
  return (
    <EvidenceLine
      className="max-w-2xl"
      question="Will a second shop pay off?"
      shown={Math.min(6, tick % 10)}
      sources={[
        { title: "Rents in Porto fell this year", pull: 0.35 },
        { title: "Two bakeries closed nearby", pull: -0.55 },
        { title: "The station brings 9,000 people a day", pull: 0.5 },
        { title: "Bakers are hard to find", pull: -0.2 },
        { title: "Nobody there sells sourdough", pull: 0.4 },
        { title: "The bank offers a small loan", pull: 0.25 },
      ]}
    />
  )
}
