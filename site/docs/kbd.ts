import type { Doc } from "../doc-types"

export default {
  usage: `import { Kbd } from "@/components/swank/kbd"

<Kbd keys={keys} />`,
  api: [
    {
      component: "Kbd",
      props: [{ name: "keys", type: "string", description: 'Keys joined by "+", such as "mod+k". "mod" is Command on a Mac and Ctrl elsewhere.' }],
    },
  ],
} satisfies Doc
