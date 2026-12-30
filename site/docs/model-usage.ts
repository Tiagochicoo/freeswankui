import type { Doc } from "../doc-types"

export default {
  usage: `import { ModelUsage } from "@/components/swank/model-usage"

<ModelUsage
  usage={[
    { provider: "Willow Labs", models: [{ name: "Spark", Tokens: 88e6, Cost: 41, Requests: 9200 }] },
  ]}
/>`,
  api: [
    {
      component: "ModelUsage",
      props: [
        { name: "usage", type: "ProviderUsage[]", description: "One bar for each provider, split by model. Each model has Tokens, Cost and Requests." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
} satisfies Doc
