import type { Doc } from "../doc-types"

export default {
  usage: `import { ReasoningPanel } from "@/components/swank/reasoning-panel"

<ReasoningPanel steps={steps} step={current} onFinish={showAnswer} />`,
  api: [
    {
      component: "ReasoningPanel",
      props: [
        { name: "steps", type: "ThinkingStep[]", description: "Each has a label, and can have a detail, a list of sources and an icon." },
        { name: "step", type: "number", description: "The step it is on, counted from 0. Past the last one it is finished. Plays by itself when left out." },
        { name: "speed", type: "number", default: "1500", description: "Milliseconds per step when it plays by itself." },
        { name: "onFinish", type: "() => void", description: "Runs when the last step ends. The steps fold away at the same time." },
        { name: "finished", type: "boolean", default: "false", description: "Starts folded, with every step done." },
        { name: "took", type: "number", default: "12", description: "Seconds to show when finished is set." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens or folds the steps." },
  ],
} satisfies Doc
