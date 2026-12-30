import type { Doc } from "../doc-types"

export default {
  usage: `import { Separator } from "@/components/swank/separator"

<Separator />`,
  api: [
    {
      component: "Separator",
      props: [
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "" },
        { name: "children", type: "React.ReactNode", description: "Text in the middle of a horizontal line." },
        { name: "decorative", type: "boolean", description: "Hide it from screen readers." },
      ],
    },
  ],
} satisfies Doc
