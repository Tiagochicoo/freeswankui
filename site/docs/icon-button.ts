import type { Doc } from "../doc-types"

export default {
  usage: `import { IconButton } from "@/components/swank/icon-button"

<IconButton label={label} />`,
  api: [
    {
      component: "IconButton",
      props: [
        { name: "label", type: "string", description: "The name for screen readers and the tooltip." },
        { name: "keys", type: "string", description: "" },
        { name: "pressed", type: "boolean", description: "Set for a toggle." },
        { name: "small", type: "boolean", description: "" },
      ],
    },
  ],
} satisfies Doc
