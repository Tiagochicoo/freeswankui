import type { Doc } from "../doc-types"

export default {
  usage: `import { CommandList } from "@/components/swank/command-menu"

<CommandList commands={commands} />`,
  api: [
    {
      component: "CommandList",
      props: [
        { name: "commands", type: "Command[]", description: "Required." },
        { name: "onRun", type: "(command: Command) => void", description: "" },
        { name: "placeholder", type: "string", default: '"Where do you want to go?"', description: "Shown while the field is empty." },
        { name: "autoFocus", type: "boolean", description: "" },
      ],
    },
  ],
} satisfies Doc
