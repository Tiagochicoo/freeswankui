import type { Doc } from "../doc-types"

export default {
  usage: `import { GlowBorder } from "@/components/swank/glow-border"

<GlowBorder className="rounded-2xl">
  <div className="p-6">Your content</div>
</GlowBorder>`,
  api: [
    {
      component: "GlowBorder",
      props: [
        { name: "colors", type: "string[]", default: "[\"#6366f1\", \"#ec4899\", \"#f59e0b\"]", description: "The colors of the light." },
        { name: "duration", type: "number", default: "4", description: "Seconds per lap." },
        { name: "glow", type: "boolean", default: "true", description: "Adds a soft glow outside the edge." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
