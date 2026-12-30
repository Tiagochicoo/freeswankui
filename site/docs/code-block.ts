import type { Doc } from "../doc-types"

export default {
  usage: `import { CodeBlock } from "@/components/swank/code-block"

<CodeBlock code={code} />`,
  api: [
    {
      component: "CodeBlock",
      props: [
        { name: "code", type: "string", description: "Required." },
        { name: "title", type: "string", description: "A file name or language for the header." },
        { name: "lineNumbers", type: "boolean", default: "true", description: "" },
        { name: "highlight", type: "number[]", description: "Line numbers to highlight, starting at 1." },
      ],
    },
  ],
} satisfies Doc
