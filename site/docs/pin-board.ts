import type { Doc } from "../doc-types"

export default {
  usage: `import { PinBoard } from "@/components/swank/pin-board"

<PinBoard text="YES" className="h-64" />`,
  api: [
    {
      component: "PinBoard",
      props: [
        { name: "text", type: "string", description: "The word pressed into the pins." },
        { name: "colors", type: "[string, string]", default: "[\"#71717a\", \"#6366f1\"]", description: "Low pins and high pins." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
