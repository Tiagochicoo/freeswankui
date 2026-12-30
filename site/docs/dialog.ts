import type { Doc } from "../doc-types"

export default {
  usage: `import { Dialog } from "@/components/swank/dialog"

<Dialog open={open} onOpenChange={onOpenChange} title={title} />`,
  api: [
    {
      component: "Dialog",
      props: [
        { name: "open", type: "boolean", description: "Required." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Required." },
        { name: "title", type: "string", description: "The heading." },
        { name: "description", type: "string", description: "A second line under the title." },
        { name: "footer", type: "React.ReactNode", description: "" },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
