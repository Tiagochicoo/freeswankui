import { AgentQueue } from "@/components/swank/agent-queue"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(400, 900)
  const jobs = [
    "Reply to Julia",
    "Check order 4821",
    "Sort returns",
    "Translate menu",
    "Tag photos",
    "Call the mill",
    "Update stock",
    "Read reviews",
    "Draft invoice",
    "Book a table",
  ]
  const wait = Math.round(5 + 4 * Math.sin(tick / 5))
  const progress = (i: number) => ((tick + i * 3) % 8) * 13 + 5
  return (
    <AgentQueue
      className="max-w-3xl"
      waiting={Array.from({ length: wait }, (_, i) => jobs[(i + 4) % 10])}
      workers={["Scout", "Relay", "Quill", "Tally"].map((name, i) => ({
        name,
        job: i === 3 && wait < 3 ? undefined : jobs[(Math.floor((tick + i * 3) / 8) + i) % 10],
        progress: progress(i),
      }))}
      done={214 + Math.floor(tick / 2)}
      failed={3 + Math.floor(tick / 40)}
      depth={Array.from({ length: 40 }, (_, i) => Math.round(5 + 4 * Math.sin((tick - 39 + i) / 5)))}
    />
  )
}
