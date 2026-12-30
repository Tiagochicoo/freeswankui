import type { Doc } from "../doc-types"

export default {
  usage: `import { FilterMenu } from "@/components/swank/filter-menu"

<FilterMenu groups={[{ name: "Status", options: ["Open", "Closed"] }]} value={filters} onValueChange={setFilters} />`,
  api: [
    {
      component: "FilterMenu",
      props: [
        { name: "groups", type: "{ name: string; options: string[] }[]", description: "The things to filter by. The first two start open." },
        { name: "value", type: "Record<string, string[]>", description: "The chosen options, by group name." },
        { name: "onValueChange", type: "(value: Record<string, string[]>) => void", description: "Called with every change." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Open the menu, fold a group, or check an option." },
    { keys: "Escape", action: "Closes the menu." },
  ],
} satisfies Doc
