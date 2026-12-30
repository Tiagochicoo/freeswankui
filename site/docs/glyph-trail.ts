import type { Doc } from "../doc-types"

export default {
  usage: `import { GlyphTrail } from "@/components/swank/glyph-trail"

<section className="relative overflow-hidden">
  <GlyphTrail />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "GlyphTrail",
      props: [
        { name: "colors", type: "string[]", default: "[\"#10b981\",\"#22d3ee\"]", description: "CSS colors to pick from." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent and lets clicks through." },
      ],
    },
  ],
} satisfies Doc
