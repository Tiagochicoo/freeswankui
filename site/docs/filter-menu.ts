import type { Doc } from "../doc-types"

export default {
  usage: `import { FilterMenu } from "@/components/swank/filter-menu"

<FilterMenu groups={groups} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "FilterMenu",
      props: [
        { name: "groups", type: "FilterGroup[]", description: "The groups, in order." },
        { name: "value", type: "Filters", description: "The current value." },
        { name: "onValueChange", type: "(value: Filters) => void", description: "Called with the new value." },
      ],
    },
  ],
} satisfies Doc
