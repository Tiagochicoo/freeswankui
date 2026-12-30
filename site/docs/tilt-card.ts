import type { Doc } from "../doc-types"

export default {
  usage: `import { TiltCard } from "@/components/swank/tilt-card"

<TiltCard className="rounded-2xl border p-6">
  <h3 className="translate-z-10">Lifted title</h3>
</TiltCard>`,
  api: [
    {
      component: "TiltCard",
      props: [
        { name: "tilt", type: "number", default: "12", description: "The steepest angle in degrees." },
        { name: "shine", type: "boolean", default: "true", description: "Shows a light that follows the pointer." },
        { name: "lift", type: "boolean", default: "true", description: "Comes a little closer while the pointer is over it." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes. Give a child a translate-z class to lift it. Children can use var(--swank-x) and var(--swank-y), from 0 to 1, to follow the light." },
      ],
    },
  ],
} satisfies Doc
