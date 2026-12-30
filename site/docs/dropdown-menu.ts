import type { Doc } from "../doc-types"

export default {
  usage: `import { MenuList } from "@/components/swank/dropdown-menu"

<MenuList label={label} items={items} trigger={trigger} />`,
  api: [
    {
      component: "MenuList",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "items", type: "MenuItem[]", description: "The rows to show, in order." },
        { name: "trigger", type: "React.ReactNode", description: "What the trigger shows." },
        { name: "triggerProps", type: "SwankButtonProps", description: "Props for the trigger button." },
        { name: "placement", type: "Placement", description: "Which side it opens on." },
      ],
    },
  ],
} satisfies Doc
