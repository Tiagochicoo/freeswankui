import type { Doc } from "../doc-types"

export default {
  usage: `import { ScrubField } from "@/components/swank/scrub-field"

<ScrubField label={label} mark={mark} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "ScrubField",
      props: [
        { name: "label", type: "string", description: "The full name, for screen readers." },
        { name: "mark", type: "React.ReactNode", description: "A letter or an icon to drag on." },
        { name: "value", type: "number", description: "The current value." },
        { name: "onValueChange", type: "(value: number) => void", description: "Called with the new value." },
        { name: "min", type: "number", default: "-Infinity", description: "The lowest allowed value." },
        { name: "max", type: "number", default: "Infinity", description: "The highest allowed value." },
        { name: "step", type: "number", default: "1", description: "How far one step moves the value." },
        { name: "unit", type: "string", description: "Shown after the value." },
        { name: "disabled", type: "boolean", description: "Fades the field and stops changes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow up or down", action: "Change by one step" },
    { keys: "Shift + Arrow up or down", action: "Change by ten steps" },
    { keys: "Page up or down", action: "Change by ten steps" },
    { keys: "Enter", action: "Use what was typed. Small sums such as 240/2 work too." },
    { keys: "Escape", action: "Go back to the old value" },
    { keys: "Shift or Alt while dragging", action: "Bigger or finer steps" },
  ],
} satisfies Doc
