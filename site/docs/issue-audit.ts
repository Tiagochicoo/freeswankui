import type { Doc } from "../doc-types"

export default {
  usage: `import { IssueAudit } from "@/components/swank/issue-audit"

<IssueAudit
  title="Checking the new website"
  agents={[{ name: "Tally", checks: "Prices and tax", progress: 0.6 }]}
  findings={[{ id: "1", agent: "Tally", level: "Serious", text: "Checkout adds tax twice" }]}
  onOpen={(id) => open(id)}
/>`,
  api: [
    {
      component: "IssueAudit",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "agents", type: "{ name: string; checks: string; progress: number }[]", description: "Who checks what, and how far each one is, 0 to 1." },
        { name: "findings", type: "Finding[]", description: "What was found, in the order it should be listed." },
        { name: "onOpen", type: "(id: string) => void", description: "Runs with the id of the finding that was pressed." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "Finding",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "text", type: "string", description: "What is wrong." },
        { name: "level", type: `"Serious" | "Minor" | "Note"`, description: "How bad it is. Decides the label and its color." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens the finding in focus." },
  ],
} satisfies Doc
