import type { Doc } from "../doc-types"

export default {
  usage: `import { SideSheet } from "@/components/swank/side-sheet"

<SideSheet open={open} onOpenChange={onOpenChange} title={title} />`,
  api: [
    {
      component: "SideSheet",
      props: [
        { name: "open", type: "boolean", description: "Required." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Required." },
        { name: "title", type: "string", description: "The heading." },
        { name: "description", type: "string", description: "A second line under the title." },
        { name: "side", type: '"right" | "left" | "bottom"', default: '"right"', description: "On phones every sheet comes from the bottom." },
        { name: "footer", type: "React.ReactNode", description: "Buttons that stay in view under the content." },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
