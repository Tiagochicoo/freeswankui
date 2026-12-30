import type { Doc } from "../doc-types"

export default {
  usage: `import { StatusPill } from "@/components/swank/status-pill"

<StatusPill tone="success">Paid</StatusPill>`,
  examples: [{ file: "tint", title: "Tint", description: "Fills the pill with its tone. Use it when the status should stand out in a list." }],
  api: [
    {
      component: "StatusPill",
      props: [
        { name: "tone", type: `"success" | "warning" | "danger" | "info" | "neutral"`, default: `"neutral"`, description: "The color of the dot or the fill." },
        { name: "appearance", type: `"outline" | "tint"`, default: `"outline"`, description: "A dot in a hairline pill, or a filled pill." },
      ],
    },
  ],
} satisfies Doc
