import type { Doc } from "../doc-types"

export default {
  usage: `import { TickProgress } from "@/components/swank/tick-progress"

<TickProgress value={64} label="Upload" />`,
  examples: [
    { file: "tones", title: "Tones", description: "Pick a tone for what the number means." },
  ],
  api: [
    {
      component: "TickProgress",
      props: [
        { name: "value", type: "number", description: "From 0 to 100." },
        { name: "label", type: "string", description: "Read out by screen readers." },
        { name: "ticks", type: "number", default: "40", description: "How many ticks to draw." },
        { name: "tone", type: `"info" | "success" | "warning" | "danger"`, default: `"info"`, description: "The color of the filled ticks." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
} satisfies Doc
