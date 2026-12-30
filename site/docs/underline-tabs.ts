import type { Doc } from "../doc-types"

export default {
  usage: `import { UnderlineTabs } from "@/components/swank/underline-tabs"

<UnderlineTabs label={label} tabs={tabs} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "UnderlineTabs",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "tabs", type: "UnderlineTab<T>[]", description: "Required." },
        { name: "value", type: "T", description: "The current value." },
        { name: "onValueChange", type: "(value: T) => void", description: "Called with the new value." },
        { name: "trailing", type: "React.ReactNode", description: "Sits at the end of the row." },
      ],
    },
  ],
} satisfies Doc
