import type { Doc } from "../doc-types"

export default {
  usage: `import { MemoryFit } from "@/components/swank/memory-fit"

<MemoryFit
  memory={32}
  models={[{ name: "Brook", size: 8 }]}
/>`,
  api: [
    {
      component: "MemoryFit",
      props: [
        { name: "models", type: "LocalModel[]", description: "Name and size in billions of parameters." },
        { name: "memory", type: "number", description: "Memory in GB to start with. The slider changes it." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
  keyboard: [
    { keys: "Left, Right", action: "Change the memory by 8 GB" },
  ],
} satisfies Doc
