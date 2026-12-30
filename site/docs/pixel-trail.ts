import type { Doc } from "../doc-types"

export default {
  usage: `import { PixelTrail } from "@/components/swank/pixel-trail"

<section className="relative overflow-hidden">
  <PixelTrail />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "PixelTrail",
      props: [
        { name: "colors", type: "string[]", default: "[\"#6366f1\",\"#a855f7\",\"#ec4899\"]", description: "CSS colors to pick from." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent and lets clicks through." },
      ],
    },
  ],
} satisfies Doc
