import type { Doc } from "../doc-types"

export default {
  usage: `import { DamageCheck } from "@/components/swank/damage-check"

<DamageCheck value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "DamageCheck",
      props: [
        { name: "value", type: "DamageMark[]", description: "The current value." },
        { name: "onValueChange", type: "(value: DamageMark[]) => void", description: "Called with the new value." },
        { name: "readOnly", type: "boolean", description: "Shows the marks without letting anyone change them." },
      ],
    },
  ],
} satisfies Doc
