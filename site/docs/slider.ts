import type { Doc } from "../doc-types"

export default {
  usage: `import { Slider } from "@/components/swank/slider"

<Slider label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "Slider",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "number", description: "The current value." },
        { name: "onValueChange", type: "(value: number) => void", description: "Called with the new value." },
        { name: "min", type: "number", default: "0", description: "The lowest allowed value." },
        { name: "max", type: "number", default: "100", description: "The highest allowed value." },
        { name: "step", type: "number", default: "1", description: "How far one step moves the value." },
        { name: "format", type: "(value: number) => string", default: "String", description: "How the value reads, such as (value) => `${value}%`." },
      ],
    },
  ],
} satisfies Doc
