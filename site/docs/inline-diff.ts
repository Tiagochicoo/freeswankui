import type { Doc } from "../doc-types"

export default {
  usage: `import { InlineDiff } from "@/components/swank/inline-diff"

<InlineDiff parts={parts} />`,
  api: [{ component: "InlineDiff", props: [{ name: "parts", type: "DiffPart[]", description: "Required." }] }],
} satisfies Doc
