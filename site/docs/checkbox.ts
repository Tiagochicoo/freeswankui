import type { Doc } from "../doc-types"

export default {
  usage: `import { Checkbox } from "@/components/swank/checkbox"

<Checkbox label={label} checked={checked} onCheckedChange={onCheckedChange} />`,
  api: [
    {
      component: "Checkbox",
      props: [
        { name: "label", type: "React.ReactNode", description: "The accessible name, shown when the component has a visible label." },
        { name: "description", type: "string", description: "A second line under the title." },
        { name: "error", type: "string", description: "A message that replaces the hint and marks the field as wrong." },
        { name: "checked", type: "boolean", description: "Whether it is on." },
        { name: "indeterminate", type: "boolean", default: "false", description: "" },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called with the new state." },
        { name: "card", type: "boolean", description: "Draws the whole row as a card." },
      ],
    },
  ],
} satisfies Doc
