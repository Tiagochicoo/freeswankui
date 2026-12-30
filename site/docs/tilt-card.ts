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
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes. Give a child a translate-z class to lift it." },
      ],
    },
  ],
} satisfies Doc
