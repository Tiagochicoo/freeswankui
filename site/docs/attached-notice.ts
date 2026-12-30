import type { Doc } from "../doc-types"

export default {
  usage: `import { AttachedNotice } from "@/components/swank/attached-notice"

<AttachedNotice message={message}>...</AttachedNotice>`,
  api: [
    {
      component: "AttachedNotice",
      props: [
        { name: "icon", type: "React.ReactNode", description: "An icon shown before the text." },
        { name: "message", type: "React.ReactNode", description: "Required." },
        { name: "action", type: "{ label: string; onClick: () => void }", description: "A control on the right of the header." },
        { name: "onClose", type: "() => void", description: "Called when it closes." },
        { name: "tone", type: "Tone", default: '"gray"', description: "The color." },
        { name: "children", type: "React.ReactNode", description: "The card it sits behind." },
      ],
    },
  ],
} satisfies Doc
