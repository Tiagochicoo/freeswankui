import { CrewShowcase } from "@/components/swank/blocks/crew-showcase"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <CrewShowcase
      heading={
        <SectionHeading align="left" title="Three helpers for one small hotel">
          They work at night, so the front desk can sleep.
        </SectionHeading>
      }
      action={{ label: "Meet them all", href: "#crew" }}
      members={[
        {
          name: "Finch",
          job: "Answers guests",
          text: "Replies to every question in the language it came in, and knows when to wake a person.",
          tint: "#f6d8c4",
          work: ["Read 14 messages", "Checked room 6 for a cot", "Asked the kitchen about oats"],
          result: "13 answered, 1 left for you",
        },
        {
          name: "Penny",
          job: "Keeps the books",
          text: "Matches payments with stays and tells you about the odd one before the bank does.",
          tint: "#d5e5cf",
          work: ["Matched 31 payments", "Found a double charge", "Wrote to the guest"],
          result: "$84 on its way back",
        },
        {
          name: "Baton",
          job: "Plans the day",
          text: "Puts arrivals, cleaning and repairs in an order that people can really walk.",
          tint: "#d5def5",
          work: ["Moved room 9 up", "Swapped two shifts", "Booked the plumber"],
          result: "Ready for 11 arrivals",
        },
      ]}
    />
  )
}
