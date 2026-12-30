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
        { name: "...props", type: `React.ComponentProps<"span">`, description: "Everything a span takes. The text stands still when the visitor prefers reduced motion." },
      ],
    },
  ],
} satisfies Doc
