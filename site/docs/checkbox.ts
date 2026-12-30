import type { Doc } from "../doc-types"

export default {
  usage: `import { Checkbox } from "@/components/swank/checkbox"

<Checkbox label={label} checked={checked} onCheckedChange={onCheckedChange} />`,
  api: [
    {
      component: "Checkbox",
      props: [
        { name: "label", type: "React.ReactNode", description: "The text next to the box." },
        { name: "description", type: "string", description: "A second line under the title." },
        { name: "error", type: "string", description: "A message that replaces the hint and marks the field as wrong." },
        { name: "checked", type: "boolean", description: "Whether it is on." },
        { name: "indeterminate", type: "boolean", default: "false", description: "Shows a dash, for a box that stands for a list with only some boxes ticked." },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called with the new state." },
        { name: "card", type: "boolean", description: "Draws the whole row as a card." },
      ],
    },
  ],
} satisfies Doc
