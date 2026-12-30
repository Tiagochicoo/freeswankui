import type { Doc } from "../doc-types"

export default {
  usage: `import { TruckLoad } from "@/components/swank/truck-load"

<TruckLoad pallets={pallets} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "TruckLoad",
      props: [
        { name: "pallets", type: "Pallet[]", description: "Everything that has to go. What has no place in `value` waits on the dock." },
        {
          name: "value",
          type: "Record<number, string>",
          description: "Which pallet stands on each place, by place number. Place 0 is front left, 1 is front right, 2 is behind 0.",
        },
        { name: "onValueChange", type: "(value: Record<number, string>) => void", description: "Called with the new value." },
        { name: "rows", type: "number", default: "11", description: "Rows of two pallets." },
        { name: "limits", type: "LoadLimits", description: "What the truck may carry, in kilograms." },
      ],
    },
  ],
} satisfies Doc
