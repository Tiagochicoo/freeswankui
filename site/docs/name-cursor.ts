import type { Doc } from "../doc-types"

export default {
  usage: `import { NameCursor } from "@/components/swank/name-cursor"

<NameCursor name="Carla">Your content</NameCursor>`,
  api: [
    {
      component: "NameCursor",
      props: [
        { name: "name", type: "string", description: "The name on the tag." },
        { name: "color", type: "string", default: "\"#6366f1\"", description: "The color of the arrow and tag." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
