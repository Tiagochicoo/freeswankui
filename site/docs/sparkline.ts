import type { Doc } from "../doc-types"

export default {
  usage: `import { Sparkline } from "@/components/swank/sparkline"

<Sparkline label="Orders, last 7 days" values={[312, 348, 331, 402]} className="h-9 w-28" />`,
  examples: [{ file: "line", title: "Colors", description: "The line takes the text color, so a text class recolors it." }],
  api: [
    {
      component: "Sparkline",
      props: [
        { name: "values", type: "number[]", description: "The points, oldest first." },
        { name: "label", type: "string", description: "Describes the line for screen readers. Without it the line is hidden from them." },
        { name: "area", type: "boolean", default: "true", description: "Fades the color in under the line." },
        { name: "baseline", type: "number", description: "Draws a dashed line at this value, such as a goal." },
        { name: "active", type: "number | null", description: "Marks this point instead of the last one." },
        {
          name: "onActiveChange",
          type: "(index: number | null) => void",
          description: "Called with the point under the pointer. Show that value next to the line.",
        },
        { name: "...props", type: `React.ComponentProps<"svg">`, description: "Everything an svg takes." },
      ],
    },
  ],
} satisfies Doc
