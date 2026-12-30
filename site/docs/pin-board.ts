import type { Doc } from "../doc-types"

export default {
  usage: `import { PinBoard } from "@/components/swank/pin-board"

<PinBoard text="YES" className="h-64" />`,
  api: [
    {
      component: "PinBoard",
      props: [
        { name: "text", type: "string", description: "The word pressed into the pins." },
        { name: "colors", type: "[string, string]", default: "[\"#a1a1aa\", \"#6366f1\"]", description: "The pins at rest and the pins that stand out." },
        { name: "gap", type: "number", default: "10", description: "Distance between pins in pixels." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
