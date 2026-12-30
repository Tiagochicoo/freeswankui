import type { Doc } from "../doc-types"

export default {
  usage: `import { IconButton } from "@/components/swank/icon-button"

<IconButton label={label} />`,
  api: [
    {
      component: "IconButton",
      props: [
        { name: "label", type: "string", description: "The name for screen readers and the tooltip." },
        { name: "keys", type: "string", description: "A shortcut to show in the tooltip, such as mod+k." },
        { name: "pressed", type: "boolean", description: "Set for a toggle." },
        { name: "small", type: "boolean", description: "28px instead of 32px. The area you can press stays larger than it looks." },
      ],
    },
  ],
} satisfies Doc
