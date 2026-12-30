import type { Doc } from "../doc-types"

export default {
  usage: `import { ChoiceCard } from "@/components/swank/choice-card"

<ChoiceCard
  question="Where should this go?"
  choices={[
    { value: "staging", label: "Staging", description: "Safe to try.", recommended: true },
    { value: "production", label: "Production", description: "Live for everyone." },
  ]}
  onSubmit={(choice) => console.log(choice.value)}
/>`,
  examples: [
    { file: "own-words", title: "Own words and later", description: "Adds a row for a typed answer, and a button to answer later." },
  ],
  api: [
    {
      component: "ChoiceCard",
      props: [
        { name: "question", type: "string", description: "What the agent needs to know." },
        { name: "choices", type: "{ value: string; label: string; description?: string; recommended?: boolean }[]", description: "The options, in order." },
        { name: "onSubmit", type: "(choice: Choice) => void", description: `Runs once with the answer. A typed answer has the value "other".` },
        { name: "allowOther", type: "boolean", default: "false", description: "Adds a last row for an answer in your own words." },
        { name: "otherPlaceholder", type: "string", default: `"Something else"`, description: "Placeholder of that row." },
        { name: "onSkip", type: "() => void", description: "Adds a button to answer later." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "1 to 9", action: "Pick an option while the card has focus." },
    { keys: "Arrow keys", action: "Move between options." },
    { keys: "Enter", action: "Sends the answer." },
  ],
} satisfies Doc
