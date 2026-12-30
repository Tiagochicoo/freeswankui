import type { Doc } from "../doc-types"

export default {
  usage: `import { ConditionBuilder } from "@/components/swank/condition-builder"

<ConditionBuilder label={label} fields={fields} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "ConditionBuilder",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "fields", type: "ConditionField[]", description: "Required." },
        { name: "value", type: "ConditionGroup", description: "The current value." },
        { name: "onValueChange", type: "(value: ConditionGroup) => void", description: "Called with the new value." },
        { name: "depth", type: "number", default: "3", description: "How many levels of groups to allow." },
      ],
    },
  ],
} satisfies Doc
