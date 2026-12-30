import type { Doc } from "../doc-types"

export default {
  usage: `import { Sparkline } from "@/components/swank/sparkline"

<Sparkline values={[3, 5, 4, 7, 6, 9]} label="Rising trend" />`,
  examples: [
    { file: "line", title: "Colors and plain lines", description: "It takes the text color. Turn off the area for a quieter line." },
  ],
  api: [
    {
      component: "Sparkline",
      props: [
        { name: "values", type: "number[]", description: "The points, from first to last." },
        { name: "label", type: "string", description: "Describes the trend. Without it, screen readers skip the drawing." },
        { name: "area", type: "boolean", default: "true", description: "Fades the color in under the line." },
        { name: "...props", type: `React.ComponentProps<"svg">`, description: "Everything an svg takes. Set the size and the color with classes." },
      ],
    },
  ],
} satisfies Doc
