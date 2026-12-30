import { AgentTimeSplit } from "@/components/swank/agent-time-split"

export default function Demo() {
  return (
    <AgentTimeSplit
      className="w-full max-w-xs"
      title="Scout today"
      parts={[
        { label: "Working", seconds: 5040 },
        { label: "Using tools", seconds: 2820 },
        { label: "Waiting on you", seconds: 1980 },
        { label: "Idle", seconds: 1260 },
      ]}
    />
  )
}
