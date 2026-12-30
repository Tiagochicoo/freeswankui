import type { Doc } from "../doc-types"

export default {
  usage: `import { PromptBlanks } from "@/components/swank/prompt-blanks"

<PromptBlanks
  templates={[
    { id: "1", title: "Follow up", group: "Sales", text: "Write to {{name}} about {{topic}}." },
  ]}
  onUse={(prompt) => send(prompt)}
/>`,
  api: [
    {
      component: "PromptBlanks",
      props: [
        { name: "templates", type: "PromptTemplate[]", description: "The saved prompts. The first one is open at the start." },
        { name: "onUse", type: "(prompt: string) => void", description: "Runs with the finished text. The button waits until every blank is filled." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "PromptTemplate",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "The name in the list." },
        { name: "group", type: "string", description: "A second line under the name, such as the team it belongs to." },
        { name: "text", type: "string", description: "The prompt. Put blanks in double braces, such as {{name}}. A name used twice is filled once." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves to the next blank." },
  ],
} satisfies Doc
