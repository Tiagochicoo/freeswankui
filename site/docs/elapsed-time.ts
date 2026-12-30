import type { Doc } from "../doc-types"

export default {
  usage: `import { ElapsedTime } from "@/components/swank/elapsed-time"

<ElapsedTime />`,
  api: [{ component: "ElapsedTime", props: [{ name: "running", type: "boolean", default: "true", description: "" }] }],
} satisfies Doc
