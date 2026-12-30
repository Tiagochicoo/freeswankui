import type { Doc } from "../doc-types"

export default {
  usage: `import { UnitFinder } from "@/components/swank/unit-finder"

<UnitFinder units={units} onValueChange={onValueChange} />`,
  api: [
    {
      component: "UnitFinder",
      props: [
        { name: "units", type: "BuildingUnit[]", description: "Every home in the building." },
        { name: "value", type: "string", description: "The id of the chosen home." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "onAsk", type: "(unit: BuildingUnit) => void", description: "Called from the button on a free home." },
        { name: "formatPrice", type: "(price: number) => string", description: "Turns a price into text." },
      ],
    },
  ],
} satisfies Doc
