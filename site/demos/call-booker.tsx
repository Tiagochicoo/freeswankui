import { CallBooker } from "@/components/swank/blocks/call-booker"

const day = (date: number, slots: number[]) => ({ date: new Date(2026, 8, date), slots })
export default function Demo() {
  return (
    <CallBooker
      person="Britt Nyholm"
      title="Tell me about your place"
      text="A short call about what you want to build. Bring a sketch, even a bad one."
      lengths={[30, 60]}
      onBook={() => new Promise((done) => setTimeout(done, 700))}
      days={[day(7, []), day(8, [570, 600, 630, 780, 840, 870]), day(9, [540, 660, 690, 930]), day(10, [600, 630, 660, 690]), day(11, [555, 720])]}
    />
  )
}
