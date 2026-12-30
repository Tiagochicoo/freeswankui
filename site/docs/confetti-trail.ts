import type { Doc } from "../doc-types"

export default {
  usage: `import { ConfettiTrail } from "@/components/swank/confetti-trail"

<section className="relative overflow-hidden">
  <ConfettiTrail />
  <div className="relative">Your content</div>
</section>`,
  api: [
    {
      component: "ConfettiTrail",
      props: [
        { name: "colors", type: "string[]", default: "[\"#f43f5e\",\"#f59e0b\",\"#10b981\",\"#3b82f6\",\"#a855f7\"]", description: "CSS colors to pick from." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "className", type: "string", description: "It fills its nearest positioned parent and lets clicks through." },
      ],
    },
  ],
} satisfies Doc
