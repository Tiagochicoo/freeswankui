import type { Doc } from "../doc-types"

export default {
  usage: `import { GlyphFire } from "@/components/swank/glyph-fire"

<section className="relative overflow-hidden">
  <GlyphFire />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "GlyphFire",
      props: [
        { name: "colors", type: "[string, string, string]", default: "[\"#b91c1c\",\"#f97316\",\"#facc15\"]", description: "Three CSS colors." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace and 0 stands still." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent. Use this to place it differently." },
      ],
    },
  ],
} satisfies Doc
