import type { Doc } from "../doc-types"

export default {
  usage: `import { TerminalReplay } from "@/components/swank/terminal-replay"

<TerminalReplay lines={[{ kind: "command", text: "npm run build" }, { kind: "success", text: "Built in 0.6s" }]} />`,
  api: [
    {
      component: "TerminalReplay",
      props: [
        { name: "lines", type: "{ text: string; kind?: \"command\" | \"output\" | \"success\" | \"error\"; aside?: string; wait?: number }[]", description: "What is typed and printed. aside is set at the end of the line, and wait shows a spinner for that many milliseconds." },
        { name: "title", type: "string", default: "\"Terminal\"", description: "The title of the window." },
        { name: "loop", type: "boolean", default: "false", description: "Starts over at the end." },
        { name: "prompt", type: "string", default: "\"$\"", description: "What stands before each command." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
