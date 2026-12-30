import type { Doc } from "../doc-types"

export default {
  usage: `import { Popover } from "@/components/swank/popover"

<Popover label={label} trigger={trigger} />`,
  api: [
    {
      component: "Popover",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "trigger", type: "React.ReactNode", description: "What the trigger button shows." },
        { name: "triggerProps", type: "SwankButtonProps", description: "Props for the trigger button." },
        { name: "placement", type: "Placement", description: "Which side it opens on." },
        { name: "title", type: "string", description: "The heading." },
        { name: "description", type: "string", description: "A second line under the title." },
        {
          name: "children",
          type: "React.ReactNode | ((close: () => void) => React.ReactNode)",
          description: "Pass a function to get a `close` callback.",
        },
      ],
    },
  ],
} satisfies Doc
