import { AgentConsensus } from "@/components/swank/agent-consensus"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(100000, 2200)
  return (
    <AgentConsensus
      className="w-full max-w-md"
      round={tick % 4}
      question="Which mill should we pick?"
      answers={["Cedar Mill", "River Mill", "Hill Farm"]}
      voters={[
        { agent: "Scout", votes: ["Cedar Mill"], why: "Cedar Mill delivers every Monday." },
        { agent: "Tally", votes: ["Hill Farm", "Hill Farm", "Cedar Mill"], why: "Hill Farm is the closest one." },
        { agent: "Quill", votes: ["River Mill", "Cedar Mill"], why: "River Mill has the best reviews." },
        { agent: "Ledger", votes: ["River Mill"], why: "River Mill is 8% cheaper if you order early." },
      ]}
    />
  )
}
