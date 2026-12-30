import type { Doc } from "../doc-types"

export default {
  usage: `import { Rating } from "@/components/swank/rating"

<Rating label={label} value={value} />`,
  api: [
    {
      component: "Rating",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "number", description: "The current value." },
        { name: "onValueChange", type: "(value: number) => void", description: "Leave out for a read-only rating, which can show halves." },
        { name: "max", type: "number", default: "5", description: "The highest allowed value." },
      ],
    },
  ],
} satisfies Doc
