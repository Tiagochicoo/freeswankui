import type { Doc } from "../doc-types"

export default {
  usage: `import { CauseFinder } from "@/components/swank/cause-finder"

<CauseFinder
  symptom="The greenhouse got too hot on Sunday"
  causes={[
    { id: "1", text: "The sensor was wrong", state: "ruled-out", proof: "Two others showed 38 degrees." },
    {
      id: "2",
      text: "The vents stayed shut",
      state: "likely",
      causes: [{ id: "3", text: "The clock jumped back an hour", state: "found" }],
    },
  ]}
/>`,
  api: [
    {
      component: "CauseFinder",
      props: [
        { name: "symptom", type: "string", description: "What went wrong." },
        { name: "causes", type: "Cause[]", description: "The possible reasons. Each one can hold deeper ones of its own." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "Cause",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "text", type: "string", description: "The possible reason." },
        { name: "state", type: `"ruled-out" | "checking" | "likely" | "found" | "open"`, description: "Ruled out is crossed out, and found is marked as the answer." },
        { name: "proof", type: "string", description: "What speaks for or against it. Optional." },
        { name: "causes", type: "Cause[]", description: "What could be behind it, one level deeper. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Folds or unfolds the reasons below the one in focus." },
  ],
} satisfies Doc
