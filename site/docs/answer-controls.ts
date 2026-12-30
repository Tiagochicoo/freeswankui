import type { Doc } from "../doc-types"

export default {
  usage: `import { AnswerControls } from "@/components/swank/answer-controls"

<AnswerControls state={state} onStop={onStop} onResume={onResume} onRetry={onRetry} />`,
  api: [
    {
      component: "AnswerControls",
      props: [
        { name: "state", type: "RunState", description: "Required." },
        { name: "onStop", type: "() => void", description: "Required." },
        { name: "onResume", type: "() => void", description: "Required." },
        { name: "onRetry", type: "() => void", description: "Called when the person retries it." },
        { name: "queued", type: "string[]", description: "`now` is true when the message should change the current run." },
        { name: "onUnqueue", type: "(index: number) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
