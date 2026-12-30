import * as React from "react"
import { Clock, Send, Sparkles, Split, Zap } from "lucide-react"

import { type BuilderStep, StepBuilder } from "@/components/swank/step-builder"

export default function Demo() {
  const [steps, setSteps] = React.useState<BuilderStep[]>([
    { id: "1", kind: "start", title: "New voicemail", detail: "the phone rings out" },
    { id: "2", kind: "ai", title: "Summarize the call", detail: "Name, topic, how urgent" },
    { id: "3", kind: "check", title: "Only if it is urgent", detail: "Otherwise stop here" },
    { id: "4", kind: "send", title: "Text the vet on duty", detail: "With a call back link" },
  ])
  return (
    <StepBuilder
      className="max-w-xs"
      steps={steps}
      onStepsChange={setSteps}
      kinds={[
        { id: "start", label: "Start", icon: <Zap />, tone: "amber" },
        { id: "ai", label: "Ask an agent", icon: <Sparkles />, tone: "violet" },
        { id: "check", label: "Condition", icon: <Split />, tone: "gray" },
        { id: "wait", label: "Wait", icon: <Clock />, tone: "blue" },
        { id: "send", label: "Send a message", icon: <Send />, tone: "green" },
      ]}
    />
  )
}
