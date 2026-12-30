import { PromptTreemap } from "@/components/swank/prompt-treemap"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(600, 1400)
  const grow = tick % 9
  return (
    <PromptTreemap
      className="w-full max-w-md"
      limit={200000}
      parts={[
        { id: "sys", label: "Instructions", tokens: 14000, tone: "violet" },
        { id: "tools", label: "Tools", tokens: 22000, tone: "amber" },
        { id: "files", label: "Files", tokens: 30000 + grow * 4000, tone: "green" },
        { id: "chat", label: "Conversation", tokens: 20000 + grow * 9000, tone: "blue" },
        { id: "mem", label: "Saved notes", tokens: 9000, tone: "red" },
      ]}
    />
  )
}
