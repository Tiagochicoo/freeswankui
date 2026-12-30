import { ContextRelay } from "@/components/swank/context-relay"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(500, 1200)
  return (
    <ContextRelay
      className="max-w-4xl"
      agent="Finch"
      at={(tick % 12) + 0}
      legs={[
        { id: "1", tasks: ["Read 40 reviews", "Group them by topic", "Find the common ones"], note: "3 topics found, 60 reviews left" },
        { id: "2", tasks: ["Read 60 reviews", "Update the groups", "Count each topic"], note: "Counts are ready to write up" },
        { id: "3", tasks: ["Write the summary", "Pick five quotes"] },
      ]}
    />
  )
}
