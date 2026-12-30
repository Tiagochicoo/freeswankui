import type { Doc } from "../doc-types"

export default {
  usage: `import { TextEdits } from "@/components/swank/text-edits"

<TextEdits parts={parts} />`,
  api: [{ component: "TextEdits", props: [{ name: "parts", type: "DiffPart[]", description: "Required." }] }],
} satisfies Doc
