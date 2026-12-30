import type { Doc } from "../doc-types"

export default {
  usage: `import { Card } from "@/components/swank/card"

<Card />`,
  api: [
    {
      component: "Card",
      props: [
        { name: "title", type: "React.ReactNode", description: "The heading." },
        { name: "description", type: "React.ReactNode", description: "A second line under the title." },
        { name: "action", type: "React.ReactNode", description: "A control on the right of the header." },
        { name: "footer", type: "React.ReactNode", description: "" },
        { name: "onOpen", type: "() => void", description: "Makes the whole card clickable. Buttons inside still work." },
        { name: "selected", type: "boolean", description: "The selected item." },
      ],
    },
  ],
} satisfies Doc
