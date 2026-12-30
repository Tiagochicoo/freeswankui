import type { Doc } from "../doc-types"

export default {
  usage: `import { Collapse } from "@/components/swank/collapse"

<Collapse title={title}>...</Collapse>`,
  api: [
    {
      component: "Collapse",
      props: [
        { name: "title", type: "React.ReactNode", description: "The heading." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Shown at the end of the row." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Pass both to control it yourself." },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
