import type { Doc } from "../doc-types"

export default {
  usage: `import { AnswerControls } from "@/components/swank/answer-controls"

<AnswerControls state={state} onStop={onStop} onResume={onResume} onRetry={onRetry} />`,
  api: [
    {
      component: "AnswerControls",
      props: [
        { name: "state", type: "RunState", description: "What the answer is doing, which decides the buttons." },
        { name: "onStop", type: "() => void", description: "Runs when the answer is stopped." },
        { name: "onResume", type: "() => void", description: "Runs when a stopped answer should go on." },
        { name: "onRetry", type: "() => void", description: "Called when the person retries it." },
        { name: "queued", type: "string[]", description: "`now` is true when the message should change the current run." },
        { name: "onUnqueue", type: "(index: number) => void", description: "Runs with the position of the waiting message that was taken out." },
      ],
    },
  ],
} satisfies Doc
