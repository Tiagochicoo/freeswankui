import type { Doc } from "../doc-types"

export default {
  usage: `import { CommandList, CommandMenu } from "@/components/swank/command-menu"

<CommandList commands={commands} />

// The same list in a dialog. Cmd or Ctrl K opens it.
<CommandMenu commands={commands} open={open} onOpenChange={setOpen} />`,
  api: [
    {
      component: "CommandList",
      props: [
        { name: "commands", type: "Command[]", description: "What can be found and run." },
        { name: "onRun", type: "(command: Command) => void", description: "Called with the command, next to its own onSelect." },
        { name: "placeholder", type: "string", default: '"Where do you want to go?"', description: "Shown while the field is empty." },
        { name: "autoFocus", type: "boolean", description: "Puts the keyboard in the search field right away." },
      ],
    },
    {
      component: "CommandMenu",
      props: [
        { name: "commands", type: "Command[]", description: "What can be found and run." },
        { name: "open", type: "boolean", description: "Shows the menu." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when it opens, also from Cmd or Ctrl K, and when it closes." },
      ],
    },
  ],
} satisfies Doc
