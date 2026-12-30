import type { Doc } from "../doc-types"

export default {
  usage: `import { InkTrail } from "@/components/swank/ink-trail"

<section className="relative overflow-hidden">
  <InkTrail />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "InkTrail",
      props: [
        { name: "colors", type: "string[]", default: "[\"#3b82f6\",\"#8b5cf6\",\"#ec4899\"]", description: "CSS colors to pick from." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent and lets clicks through." },
      ],
    },
  ],
} satisfies Doc
