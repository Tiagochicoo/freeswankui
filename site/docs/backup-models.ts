import type { Doc } from "../doc-types"

export default {
  usage: `import { BackupModels } from "@/components/swank/backup-models"

<BackupModels
  tries={[
    { name: "Deep", state: "failed", note: "Rate limit" },
    { name: "Balanced", state: "trying", note: "Asking" },
    { name: "Quick", state: "waiting", note: "Next in line" },
  ]}
/>`,
  api: [
    {
      component: "BackupModels",
      props: [
        { name: "tries", type: "FallbackTry[]", description: "The models in the order they are asked. Change the states as answers come in." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "FallbackTry",
      props: [
        { name: "name", type: "string", description: "What the model is called." },
        { name: "state", type: `"failed" | "answered" | "trying" | "waiting"`, description: "Decides the color, and which line the request travels along." },
        { name: "note", type: "string", description: "A few words below the name, such as the error or the time it took." },
      ],
    },
  ],
} satisfies Doc
