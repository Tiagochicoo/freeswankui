import type { Doc } from "../doc-types"

export default {
  usage: `import { ColorPanel } from "@/components/swank/color-picker"

<ColorPanel label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "ColorPanel",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "string", description: "A hex color." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "presets", type: "{ name: string; value: string }[]", description: "" },
      ],
    },
    {
      component: "ColorPicker",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "string", description: "A hex color." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "presets", type: "{ name: string; value: string }[]", description: "" },
      ],
    },
  ],
} satisfies Doc
