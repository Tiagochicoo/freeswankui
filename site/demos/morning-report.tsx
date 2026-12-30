import { MorningReport } from "@/components/swank/morning-report"

export default function Demo() {
  return (
    <MorningReport
      className="max-w-3xl"
      title="Last night"
      activity={[4, 9, 22, 14, 6, 3, 11, 31, 18, 7].map((count, i) => ({ hour: `${(i + 21) % 24}:00`, count }))}
      items={[
        { id: "1", agent: "Baton", title: "Refund $86.40 to Tom Reed?", column: "Needs you", action: "Approve" },
        { id: "2", agent: "Nib", title: "Pick a photo for the newsletter", column: "Needs you", action: "Choose" },
        { id: "3", agent: "Penny", title: "The bank import stopped at row 40", column: "Failed", action: "Retry" },
        { id: "4", agent: "Finch", title: "Found three cheaper flour mills", column: "Done" },
        { id: "5", agent: "Tally", title: "Matched 88 payments", column: "Done" },
        { id: "6", agent: "Nib", title: "Answered 14 customers", column: "Done" },
        { id: "7", agent: "Baton", title: "Moved two deliveries to Friday", column: "Done" },
      ]}
    />
  )
}
