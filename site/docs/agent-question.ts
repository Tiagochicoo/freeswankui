import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentQuestion } from "@/components/swank/agent-question"

<AgentQuestion
  agent="Nib"
  question="Where should this go?"
  options={[
    { label: "Staging", detail: "Safe to try.", suggested: true },
    { label: "Production", detail: "Live for everyone." },
  ]}
  onAnswer={(answer, option) => reply(answer)}
/>`,
  examples: [
    { file: "confirm", title: "Pick, then continue", description: "With confirm a press only selects, so a wrong key costs nothing. Continue sends the answer." },
    { file: "later", title: "Own words and later", description: "Changes the hint for a typed answer, and adds a button to answer later." },
  ],
  api: [
    {
      component: "AgentQuestion",
      props: [
        { name: "question", type: "string", description: "What the agent needs to know." },
        { name: "options", type: "DecisionOption[]", description: "The choices, in order: { label, value?, detail?, preview?, suggested? }. A preview shows under the list while its option is in focus." },
        { name: "onAnswer", type: "(answer: string, option?: DecisionOption) => void", description: "Runs with the answer. The option is missing when the answer was typed by hand." },
        { name: "agent", type: "string", description: "Who asks. Shows its face and name above the question." },
        { name: "confirm", type: "boolean", default: "false", description: "Pick first, then press Continue. Without it one press answers." },
        { name: "allowOwn", type: "boolean", default: "true", description: "Takes an answer in the person's own words." },
        { name: "ownPlaceholder", type: "string", default: `"Or say it in your own words"`, description: "The hint in that field." },
        { name: "onSkip", type: "() => void", description: "Adds a button to answer later." },
        { name: "allowChange", type: "boolean", default: "true", description: "Keeps a button to change the answer after it is given." },
        { name: "...props", type: `React.ComponentProps<"section">`, description: "Everything a section takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "1 to 9", action: "Pick an option while the card has focus. The number after the last option goes to the text field." },
    { keys: "↑ ↓", action: "Move between options." },
    { keys: "Enter", action: "Answers with the option in focus, or sends the typed answer." },
  ],
} satisfies Doc
