import type { Doc } from "../doc-types"

export default {
  usage: `import { DustTrail } from "@/components/swank/dust-trail"

<section className="relative overflow-hidden">
  <DustTrail />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "DustTrail",
      props: [
        { name: "colors", type: "string[]", default: "[\"#fbbf24\",\"#f472b6\",\"#a78bfa\"]", description: "CSS colors to pick from." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent and lets clicks through." },
      ],
    },
  ],
} satisfies Doc
