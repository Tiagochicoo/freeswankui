import type { Doc } from "../doc-types"

export default {
  usage: `import { ScrollTrace } from "@/components/swank/scroll-trace"

<ScrollTrace steps={steps} />`,
  api: [
    {
      component: "ScrollTrace",
      props: [
        { name: "steps", type: "TraceStep[]", description: "The steps, in order." },
        { name: "focus", type: "number", default: "0.6", description: "How far down the screen the line ends, from 0 to 1." },
      ],
    },
  ],
} satisfies Doc
