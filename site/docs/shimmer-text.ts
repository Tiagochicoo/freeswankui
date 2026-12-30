import type { Doc } from "../doc-types"

export default {
  usage: `import { ShimmerText } from "@/components/swank/shimmer-text"

<ShimmerText>Searching the archive</ShimmerText>`,
  examples: [
    { file: "color", title: "Color", description: "The light works on whatever color the text has." },
  ],
  api: [
    {
      component: "ShimmerText",
      props: [
        { name: "active", type: "boolean", default: "true", description: "Set it to false when the work is done. The text stays where it is." },
        { name: "seconds", type: "number", default: "1.8", description: "How long one pass takes. Give a long line more time." },
        { name: "...props", type: `React.ComponentProps<"span">`, description: "Everything a span takes. The text stands still when the visitor prefers reduced motion." },
      ],
    },
  ],
} satisfies Doc
