import type { Doc } from "../doc-types"

export default {
  usage: `import { StreamedText, useSmoothStream } from "@/components/swank/response-stream"

const text = useSmoothStream(received, done)

<StreamedText text={text} caret={!done} />`,
  examples: [
    { file: "live", title: "From a real stream", description: "The hook evens out pieces that arrive in bursts." },
  ],
  api: [
    {
      component: "useSmoothStream",
      props: [
        { name: "text", type: "string", description: "Everything received so far." },
        { name: "done", type: "boolean", default: "false", description: "Set it when the stream has ended, so the last word shows." },
        { name: "speed", type: "number", default: "32", description: "Milliseconds per word. It goes faster when it falls behind." },
      ],
    },
    {
      component: "StreamedText",
      props: [
        { name: "text", type: "string", description: "Text that grows, or the whole text together with words." },
        { name: "words", type: "number", description: "How many words to show. Leave it out to show everything." },
        { name: "caret", type: "boolean", default: "false", description: "A small dot after the last word." },
        { name: "...props", type: `React.ComponentProps<"p">`, description: "Everything a p takes." },
      ],
    },
    {
      component: "ResponseStream",
      props: [
        { name: "text", type: "string", description: "The whole text. It plays word by word, with stop, continue and retry." },
        { name: "speed", type: "number", default: "45", description: "Milliseconds per word." },
        { name: "failAt", type: "number", description: "Stops with an error at this word, once. Useful to show the retry state." },
        { name: "onStateChange", type: `(state: "streaming" | "stopped" | "failed" | "done") => void`, description: "Runs when the state changes." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
} satisfies Doc
