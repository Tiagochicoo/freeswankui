import type { Doc } from "../doc-types"

export default {
  usage: `import { Tooltip } from "@/components/swank/tooltip"

<Tooltip label={label}>...</Tooltip>`,
  api: [
    {
      component: "Tooltip",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "keys", type: "string", description: 'A shortcut to show, such as "mod+k".' },
        { name: "placement", type: "Placement", default: '"top-center"', description: "Which side it opens on." },
        { name: "children", type: 'React.ReactElement<{ "aria-describedby"?: string }>', description: "One focusable element." },
      ],
    },
  ],
} satisfies Doc
