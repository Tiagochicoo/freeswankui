import type { Doc } from "../doc-types"

export default {
  usage: `import { MindSphere } from "@/components/swank/mind-sphere"

<MindSphere state={state} />`,
  api: [
    {
      component: "MindSphere",
      props: [
        { name: "state", type: "MindState", description: "Required." },
        { name: "label", type: "string", description: "Words under it, or beside it when it is small. Each state has its own when left out." },
        { name: "size", type: "number", default: "inlineSize", description: "Width of the ball in pixels." },
        { name: "inline", type: "boolean", description: "Puts a small ball and its words on one line, to sit in a chat." },
      ],
    },
  ],
} satisfies Doc
