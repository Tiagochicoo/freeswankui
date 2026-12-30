import type { Doc } from "../doc-types"

export default {
  usage: `import { ExperimentCard } from "@/components/swank/experiment-card"

<ExperimentCard
  title="Sign-up button text"
  detail="Day 9, 12,480 visitors"
  metrics={["Sign-ups"]}
  confidence={96}
  winner={winner}
  onPick={setWinner}
  onUndo={() => setWinner(undefined)}
  variants={[
    { name: "Get started", rates: { "Sign-ups": 4.1 }, trend: [4, 4, 5, 4] },
    { name: "Try it free", rates: { "Sign-ups": 4.9 }, trend: [3, 4, 6, 8] },
  ]}
/>`,
  api: [
    {
      component: "ExperimentCard",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "detail", type: "string", description: "A quiet line under it." },
        { name: "metrics", type: "string[]", description: "What people can compare. The first one shows first." },
        {
          name: "variants",
          type: "{ name: string; rates: Record<string, number>; trend: number[] }[]",
          description: "The first one is the original. Each needs a rate, in percent, for every metric.",
        },
        { name: "confidence", type: "number", description: "How sure the result is, in percent. The mark sits at 95." },
        { name: "winner", type: "string", description: "Name of the variant that won. It locks the card." },
        { name: "onPick", type: "(name: string) => void", description: "Called with the chosen variant." },
        { name: "onUndo", type: "() => void", description: "Adds a way back after picking." },
      ],
    },
  ],
  keyboard: [{ keys: "↑ ↓", action: "Chooses another variant." }],
} satisfies Doc
