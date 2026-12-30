import type { Doc } from "../doc-types"

export default {
  usage: `import { BodyMap } from "@/components/swank/body-map"

<BodyMap value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "BodyMap",
      props: [
        { name: "value", type: "PainMark[]", description: "One mark for each part that hurts." },
        { name: "onValueChange", type: "(value: PainMark[]) => void", description: "Called with the new value." },
        { name: "readOnly", type: "boolean", description: "Shows the marks without letting anyone change them." },
      ],
    },
  ],
} satisfies Doc
