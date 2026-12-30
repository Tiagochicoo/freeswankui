import type { Doc } from "../doc-types"

export default {
  usage: `import { AccessPrompt } from "@/components/swank/access-prompt"

<AccessPrompt agent={agent} why={why} />`,
  api: [
    {
      component: "AccessPrompt",
      props: [
        { name: "agent", type: "string", description: "The agent that asks, with its face." },
        { name: "why", type: "string", description: 'The right, such as "Read your calendar".' },
        { name: "wont", type: "string[]", description: "Plain lines on what will happen." },
        { name: "icon", type: "React.ReactNode", description: "An icon shown before the text." },
        { name: "onAnswer", type: "(length: PermissionLength | undefined) => void", description: "Runs with how long the access lasts, or undefined when it is refused or taken back." },
      ],
    },
  ],
} satisfies Doc
