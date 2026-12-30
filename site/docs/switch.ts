import type { Doc } from "../doc-types"

export default {
  usage: `import { Switch } from "@/components/swank/switch"

<Switch checked={checked} onCheckedChange={onCheckedChange} />`,
  api: [
    {
      component: "Switch",
      props: [
        { name: "label", type: "React.ReactNode", description: "Leave the label out only when `aria-label` is set." },
        { name: "description", type: "string", description: "A second line under the title." },
        { name: "checked", type: "boolean", description: "Whether it is on." },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called with the new state." },
        { name: "row", type: "boolean", description: "Puts the switch at the end of a full-width row." },
      ],
    },
  ],
} satisfies Doc
