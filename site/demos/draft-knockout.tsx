import { DraftKnockout } from "@/components/swank/draft-knockout"

export default function Demo() {
  return (
    <DraftKnockout
      className="max-w-3xl"
      rounds={[
        [
          { a: "Draft A", b: "Draft B", scoreA: 7.1, scoreB: 8.4, why: "B explains the ferry times. A leaves them out." },
          { a: "Draft C", b: "Draft D", scoreA: 8.8, scoreB: 6.2, why: "D repeats the first paragraph at the end." },
          { a: "Draft E", b: "Draft F", scoreA: 7.9, scoreB: 7.5, why: "Close. E is shorter and loses nothing." },
          { a: "Draft G", b: "Draft H", scoreA: 5.8, scoreB: 8.1, why: "G gets the island's name wrong." },
        ],
        [
          { a: "Draft B", b: "Draft C", scoreA: 8.2, scoreB: 9, why: "C puts the most useful fact first." },
          { a: "Draft E", b: "Draft H", scoreA: 7.7, scoreB: 8.3, why: "H reads better aloud." },
        ],
        [{ a: "Draft C", b: "Draft H", scoreA: 9.1, scoreB: 8.5, why: "C is ready to publish as it is." }],
      ]}
    />
  )
}
