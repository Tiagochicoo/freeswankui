import type { Doc } from "../doc-types"

export default {
  usage: `import { StatusPill } from "@/components/swank/status-pill"

<StatusPill tone="success">Paid</StatusPill>`,
  examples: [
    { file: "tint", title: "Tint", description: "Fills the pill with its tone. Use it when the status should stand out in a list." },
    { file: "live", title: "Live and icons", description: "A pulsing dot shows that something is happening now. An icon replaces the dot." },
  ],
  api: [
    {
      component: "StatusPill",
      props: [
        { name: "tone", type: `"success" | "warning" | "danger" | "info" | "purple" | "neutral"`, default: `"neutral"`, description: "The color of the dot or the fill." },
        { name: "appearance", type: `"outline" | "tint"`, default: `"outline"`, description: "A dot in a hairline pill, or a filled pill." },
        { name: "live", type: "boolean", default: "false", description: "Shows a pulsing dot." },
        { name: "icon", type: "React.ReactNode", description: "Replaces the dot." },
        { name: "...props", type: `React.ComponentProps<"span">`, description: "Everything a span takes." },
      ],
    },
  ],
} satisfies Doc
