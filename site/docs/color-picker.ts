import type { Doc } from "../doc-types"

export default {
  usage: `import { ColorPicker } from "@/components/swank/color-picker"

<ColorPicker
  label="Brand color"
  value={color}
  onValueChange={setColor}
  presets={[{ name: "Ocean", value: "#2563eb" }]}
/>`,
  api: [
    {
      component: "ColorPicker, ColorPanel",
      props: [
        { name: "label", type: "string", description: "Names the control for screen readers." },
        { name: "value", type: "string", description: "A hex color." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with a hex color while it changes." },
        { name: "presets", type: "{ name: string; value: string }[]", description: "Swatches to pick from." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Change saturation and brightness on the field, or the hue on the bar." },
    { keys: "Escape", action: "Closes the panel." },
  ],
} satisfies Doc
