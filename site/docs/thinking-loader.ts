import type { Doc } from "../doc-types"

export default {
  usage: `import { ThinkingLoader } from "@/components/swank/thinking-loader"

<ThinkingLoader phases={["Reading", "Writing"]} step={phase} />`,
  api: [
    {
      component: "ThinkingLoader",
      props: [
        { name: "phases", type: "string[]", description: "What it says, in order." },
        { name: "step", type: "number", description: "The phase it is in, counted from 0. Past the last one it is done. Plays by itself when left out." },
        { name: "done", type: "string", default: `"Done"`, description: "What it says at the end." },
        { name: "speed", type: "number", default: "1800", description: "Milliseconds per phase when it plays by itself." },
        { name: "...props", type: `React.ComponentProps<"span">`, description: "Everything a span takes." },
      ],
    },
  ],
} satisfies Doc
