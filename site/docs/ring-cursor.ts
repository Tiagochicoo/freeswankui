import type { Doc } from "../doc-types"

export default {
  usage: `import { RingCursor } from "@/components/swank/ring-cursor"

<RingCursor>
  <a href="/work">Our work</a>
  <img data-cursor="Open" src="/photo.jpg" alt="The studio" />
</RingCursor>`,
  api: [
    {
      component: "RingCursor",
      props: [
        { name: "color", type: "string", default: "\"currentColor\"", description: "Any CSS color." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes. Put data-cursor=\"Label\" on a child to show a label over it." },
      ],
    },
  ],
} satisfies Doc
