import * as React from "react"

import { FeedbackMemory, type LearnedRule } from "@/components/swank/feedback-memory"

export default function Demo() {
  const [rules, setRules] = React.useState<LearnedRule[]>([
    {
      id: "1",
      state: "new",
      rule: "Always give the delivery day, not the number of days.",
      from: [
        { who: "Mina Okoye", text: "Say Friday, not in three days." },
        { who: "Idris Kaplan", text: "Which day is that?" },
      ],
    },
    {
      id: "2",
      state: "kept",
      rule: "Never promise a refund before it is approved.",
      from: [{ who: "Ana Beck", text: "Ask me first before you offer money back." }],
    },
  ])
  return (
    <FeedbackMemory
      className="max-w-md"
      rules={rules}
      onKeep={(id) => setRules(rules.map((rule) => (rule.id === id ? { ...rule, state: "kept" } : rule)))}
      onForget={(id) => setRules(rules.filter((rule) => rule.id !== id))}
    />
  )
}
