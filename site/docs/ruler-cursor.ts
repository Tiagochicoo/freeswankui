import type { Doc } from "../doc-types"

export default {
  usage: `import { RulerCursor } from "@/components/swank/ruler-cursor"

<RulerCursor className="h-80">Your content</RulerCursor>`,
  api: [
    {
      component: "RulerCursor",
      props: [
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
