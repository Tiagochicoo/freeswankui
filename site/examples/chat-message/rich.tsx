import { AgentSteps } from "@/components/swank/agent-steps"
import { ChatMessage } from "@/components/swank/chat-message"

export default function Example() {
  return (
    <ChatMessage from="assistant" name="Researcher" copyText="Rent is the biggest cost, at 31% of spending." className="w-full max-w-md">
      <AgentSteps summary="Worked for 6s" steps={[{ label: "Read 12 invoices" }, { label: "Grouped them by type" }]} />
      <p>Rent is the biggest cost, at 31% of spending.</p>
    </ChatMessage>
  )
}
