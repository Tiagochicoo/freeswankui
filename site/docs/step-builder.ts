import type { Doc } from "../doc-types"

export default {
  when: "Use it for a run that goes straight down. When paths split and join, use a canvas.",
  usage: `import { StepBuilder } from "@/components/swank/step-builder"

<StepBuilder
  kinds={[
    { id: "start", label: "Start", icon: <Zap />, tone: "amber" },
    { id: "ai", label: "Ask an agent", icon: <Sparkles />, tone: "violet" },
  ]}
  steps={[
    { id: "1", kind: "start", title: "New voicemail", detail: "the phone rings out" },
    { id: "2", kind: "ai", title: "Summarize the call", detail: "Name and topic" },
  ]}
  onStepsChange={setSteps}
/>`,
  api: [
    {
      component: "StepBuilder",
      props: [
        { name: "kinds", type: "BuilderKind[]", description: "The sorts of steps. The first is the trigger, the others can be added between any two steps." },
        { name: "steps", type: "BuilderStep[]", description: "The steps, in order. The first one is the trigger and stays first." },
        { name: "onStepsChange", type: "(steps: BuilderStep[]) => void", description: "Runs with the new list when a step is added, moved, switched off or removed." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "BuilderStep",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What the step is called." },
        { name: "detail", type: "string", description: "What it does, in a few words. Optional." },
        { name: "kind", type: "string", description: "Id of its kind." },
        { name: "off", type: "boolean", description: "The step is skipped. Optional." },
      ],
    },
    {
      component: "BuilderKind",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "The name in the menu." },
        { name: "icon", type: "React.ReactNode", description: "A small icon." },
        { name: "tone", type: "Tone", description: "Its color." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens the menu of a step, or the menu to add one." },
    { keys: "↑ ↓", action: "Moves inside a menu." },
  ],
} satisfies Doc
