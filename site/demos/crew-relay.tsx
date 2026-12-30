import { CrewRelay } from "@/components/swank/blocks/crew-relay"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <CrewRelay
      heading={<SectionHeading title="Ask once. A whole crew answers." />}
      scenes={[
        {
          ask: "Can we fit a wedding of 60 on 12 June?",
          steps: [
            { name: "Finch", does: "Reading the calendar", found: "The barn is free from noon" },
            { name: "Penny", does: "Counting chairs and cost", found: "58 chairs, two short. $3,900" },
            { name: "Wick", does: "Checking the weather notes", found: "Rain in 2 of the last 5 years" },
          ],
          answer: "Yes, in the barn from noon. Borrow two chairs from the café and keep the tent on hold. I put a quote of $3,900 in your drafts.",
        },
        {
          ask: "Why did the oven bill double?",
          steps: [
            { name: "Penny", does: "Comparing two bills", found: "Up from $210 to $433" },
            { name: "Tally", does: "Reading the meter by hour", found: "It runs from 2 to 5 at night" },
            { name: "Baton", does: "Looking at who was there", found: "Nobody. The timer is wrong" },
          ],
          answer:
            "The timer moved when the power went out on the 4th, so the oven heats an empty kitchen every night. I made a task to reset it today.",
        },
      ]}
    />
  )
}
