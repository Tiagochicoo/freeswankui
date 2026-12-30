import type { Doc } from "../doc-types"

export default {
  usage: `import { EmptyState } from "@/components/swank/empty-state"

<EmptyState title={title} />`,
  api: [
    {
      component: "EmptyState",
      props: [
        { name: "icon", type: "React.ReactNode", description: "An icon shown before the text." },
        { name: "title", type: "string", description: "The heading." },
        { name: "description", type: "string", description: "A second line under the title." },
        { name: "action", type: "React.ReactNode", description: "The button for the first step." },
        { name: "framed", type: "boolean", description: "Draws a dashed frame." },
      ],
    },
  ],
} satisfies Doc
