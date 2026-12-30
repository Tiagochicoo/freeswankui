import { AgentLoop } from "@/components/swank/agent-loop"

export default function Demo() {
  return (
    <AgentLoop
      className="max-w-4xl"
      steps={[
        { agent: "Beacon", label: "Plan", state: "done" },
        { agent: "Scout", label: "Build", state: "done", note: "3 tries" },
        { agent: "Tally", label: "Test", state: "done" },
        { agent: "Quill", label: "Review", state: "working", note: "Reading round 3" },
        { agent: "Relay", label: "Publish", state: "waiting" },
      ]}
      returns={[
        { from: 2, to: 1, count: 2, why: "failed" },
        { from: 3, to: 1, count: 1, why: "changes" },
      ]}
    />
  )
}
