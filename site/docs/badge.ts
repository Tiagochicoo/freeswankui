import type { Doc } from "../doc-types"

export default {
  usage: `import { Badge } from "@/components/swank/badge"

<Badge />`,
  api: [
    {
      component: "Badge",
      props: [
        { name: "tone", type: "BadgeTone", default: '"gray"', description: "The color." },
        { name: "dot", type: 'boolean | "live"', description: 'A dot in the badge\'s color. It pulses when "live".' },
      ],
    },
  ],
} satisfies Doc
