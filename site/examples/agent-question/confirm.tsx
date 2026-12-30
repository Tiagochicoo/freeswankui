import { AgentQuestion } from "@/components/swank/agent-question"

export default function Example() {
  return (
    <AgentQuestion
      confirm
      className="w-full max-w-md"
      question="Where should I publish this first?"
      ownPlaceholder="Something else"
      options={[
        { value: "staging", label: "Staging", detail: "Only your team can see it.", suggested: true },
        { value: "beta", label: "Beta group", detail: "120 people who asked to try new things." },
        { value: "production", label: "Production", detail: "Live for everyone right away." },
      ]}
    />
  )
}
