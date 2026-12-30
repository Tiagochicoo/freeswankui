import type { Doc } from "../doc-types"

export default {
  usage: `import { TokenLimit } from "@/components/swank/token-limit"

<TokenLimit
  limit={40000}
  runs={[
    { label: "Run 201", tokens: 22000, model: "Balanced" },
    { label: "Run 202", tokens: 46000, model: "Deep" },
  ]}
/>`,
  api: [
    {
      component: "TokenLimit",
      props: [
        { name: "runs", type: "TokenRun[]", description: "The runs, oldest first. Point at a bar to read its number." },
        { name: "limit", type: "number", description: "Tokens a run may take. The part above it is drawn in pink." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "TokenRun",
      props: [
        { name: "label", type: "string", description: "The name of the run. Keep it unique." },
        { name: "tokens", type: "number", description: "Tokens it took." },
        { name: "model", type: "string", description: "Which model ran. Every model gets its own color." },
      ],
    },
  ],
} satisfies Doc
