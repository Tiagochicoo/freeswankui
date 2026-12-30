import { ReworkLoop } from "@/components/swank/rework-loop"

export default function Demo() {
  return (
    <ReworkLoop
      className="max-w-4xl"
      steps={[
        { agent: "Wick", label: "Plan", state: "done" },
        { agent: "Finch", label: "Build", state: "done", note: "3 tries" },
        { agent: "Tally", label: "Test", state: "done" },
        { agent: "Nib", label: "Review", state: "working", note: "Reading round 3" },
        { agent: "Baton", label: "Publish", state: "waiting" },
      ]}
      returns={[
        { from: 2, to: 1, count: 2, why: "failed" },
        { from: 3, to: 1, count: 1, why: "changes" },
      ]}
    />
  )
}
