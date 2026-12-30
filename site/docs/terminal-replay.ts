import type { Doc } from "../doc-types"

export default {
  usage: `import { TerminalReplay } from "@/components/swank/terminal-replay"

<TerminalReplay lines={[{ kind: "command", text: "npm run build" }, { kind: "success", text: "Built in 0.6s" }]} />`,
  api: [
    {
      component: "TerminalReplay",
      props: [
        { name: "lines", type: "{ text: string; kind?: \"command\" | \"output\" | \"success\" | \"error\" }[]", description: "The session. Commands are typed and the rest is printed." },
        { name: "title", type: "string", default: "\"Terminal\"", description: "The title of the window." },
        { name: "loop", type: "boolean", default: "false", description: "Starts over at the end." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
