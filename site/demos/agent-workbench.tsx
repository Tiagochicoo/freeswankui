import { Calculator, FilePen, Globe } from "lucide-react"

import { AgentWorkbench } from "@/components/swank/agent-workbench"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(100000, 1900)
  const plays = [
    ["f1", "Reading the price list"],
    ["t1", "Searching for mills"],
    ["f2", "Checking last year"],
    ["t2", "Adding up the bags"],
    ["t3", "Writing the summary"],
  ]
  const [using, doing] = plays[tick % 5]
  return (
    <AgentWorkbench
      className="max-w-3xl"
      agent="Finch"
      person="Mina Okoye"
      task="Find cheaper flour"
      doing={doing}
      using={using}
      files={[
        { id: "f1", name: "price-list.csv" },
        { id: "f2", name: "orders-2025.csv" },
      ]}
      tools={[
        { id: "t1", name: "Web search", icon: <Globe /> },
        { id: "t2", name: "Calculator", icon: <Calculator /> },
        { id: "t3", name: "Documents", icon: <FilePen /> },
      ]}
    />
  )
}
