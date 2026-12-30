import type { Doc } from "../doc-types"

export default {
  usage: `import { Spinner } from "@/components/swank/spinner"

<Spinner />`,
  api: [
    {
      component: "Spinner",
      props: [{ name: "label", type: "string", description: "Read out by screen readers. Leave out when text next to it says the same." }],
    },
  ],
} satisfies Doc
