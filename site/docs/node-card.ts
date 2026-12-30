import type { Doc } from "../doc-types"

export default {
  usage: `import { NodeStatusMark } from "@/components/swank/node-card"

<NodeStatusMark title={title} />`,
  api: [
    {
      component: "NodeStatusMark",
      props: [
        { name: "icon", type: "React.ReactNode", description: "An icon shown before the text." },
        { name: "title", type: "string", description: "The heading." },
        { name: "subtitle", type: "React.ReactNode", description: "A quiet line under the title." },
        { name: "tone", type: "Tone", default: '"gray"', description: "The color." },
        { name: "status", type: "NodeStatus", description: "The current state." },
        { name: "rows", type: "{ label: string; value: React.ReactNode }[]", description: "Settings or results, one per line." },
        { name: "footer", type: "{ label: string; value: React.ReactNode }", description: "One line at the bottom, such as the time it took." },
        { name: "selected", type: "boolean", description: "The selected item." },
        { name: "skipped", type: "boolean", description: "Fades the card for a step that did not run." },
      ],
    },
  ],
} satisfies Doc
