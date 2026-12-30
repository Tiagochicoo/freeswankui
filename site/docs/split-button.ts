import type { Doc } from "../doc-types"

export default {
  usage: `import { SplitButton } from "@/components/swank/split-button"

<SplitButton items={items} />`,
  api: [
    {
      component: "SplitButton",
      props: [
        { name: "items", type: "MenuItem[]", description: "The other actions." },
        { name: "menuLabel", type: "string", default: '"More options"', description: "Names the menu for screen readers." },
      ],
    },
  ],
} satisfies Doc
