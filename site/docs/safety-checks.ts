import type { Doc } from "../doc-types"

export default {
  usage: `import { SafetyChecks } from "@/components/swank/safety-checks"

<SafetyChecks
  total={8640}
  stages={[
    { id: "1", label: "Length and format", blocked: 412, reasons: [{ label: "Too long", count: 412 }] },
    { id: "2", label: "Personal details", blocked: 706, reasons: [{ label: "Card number", count: 706 }] },
  ]}
/>`,
  api: [
    {
      component: "SafetyChecks",
      props: [
        { name: "total", type: "number", description: "Requests that came in." },
        { name: "stages", type: "GuardStage[]", description: "The checks, in the order they run. What one blocks never reaches the next." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "GuardStage",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "What is checked." },
        { name: "blocked", type: "number", description: "Requests it stopped." },
        { name: "reasons", type: "{ label: string; count: number }[]", description: "Why, with a count for each. Shown when the check is open." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens or closes the check in focus." },
  ],
} satisfies Doc
