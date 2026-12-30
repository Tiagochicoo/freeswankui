import type { Doc } from "../doc-types"

export default {
  usage: `import { StreamedText } from "@/components/swank/response-stream"

<StreamedText text={text} />`,
  api: [
    {
      component: "StreamedText",
      props: [
        { name: "text", type: "string", description: "Required." },
        {
          name: "onStateChange",
          type: "(state: StreamState) => void",
          description: "Stop with an error at this word, once. Useful to show the retry state.",
        },
      ],
    },
  ],
} satisfies Doc
