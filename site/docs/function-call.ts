import type { Doc } from "../doc-types"

export default {
  when: "Use FunctionCall for one call inside a message, and ToolCallGroup when an answer took several.",
  usage: `import { ToolCallGroup } from "@/components/swank/function-call"

<ToolCallGroup
  calls={[
    { id: "1", tool: "find_orders", summary: "3 late orders", state: "done", seconds: 0.8, output: "[4817, 4802]" },
    { id: "2", tool: "write_email", summary: "Drafting a note", state: "running", seconds: 4 },
  ]}
  onRetry={(id) => retry(id)}
/>`,
  api: [
    {
      component: "FunctionCall",
      props: [
        { name: "call", type: "ToolCall", description: "The call to show. While it runs, its time counts up by itself." },
        { name: "onRetry", type: "() => void", description: "Adds a Try again button to a failed call." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Starts with the input and output showing." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "ToolCallGroup",
      props: [
        { name: "calls", type: "ToolCall[]", description: "The calls, in order. The line above them counts the tools, the failures and the total time." },
        { name: "onRetry", type: "(id: string) => void", description: "Runs with the id of the failed call to try again." },
        { name: "defaultOpen", type: "boolean", default: "true", description: "Starts with the list unfolded." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "ToolCall",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "tool", type: "string", description: "The name of the tool, in code letters." },
        { name: "summary", type: "string", description: "What it did, in a few words." },
        { name: "state", type: `"running" | "done" | "failed"`, description: "Running shows a spinner, failed a red cross." },
        { name: "seconds", type: "number", description: "Seconds it took, or seconds so far." },
        { name: "input", type: "string", description: "What was sent. Leave it out to hide the block. Optional." },
        { name: "output", type: "string", description: "What came back, or the error when it failed. Optional." },
        { name: "icon", type: "React.ReactNode", description: "Drawn before the name. A wrench by default." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Folds or unfolds the call in focus." },
  ],
} satisfies Doc
