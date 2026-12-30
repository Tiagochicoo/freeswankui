import type { Doc } from "../doc-types"

export default {
  usage: `import { SignOffDesk } from "@/components/swank/sign-off-desk"

<SignOffDesk
  items={[
    {
      id: "1",
      agent: "Nib",
      title: "Welcome text for the choir",
      kind: "Web page",
      flags: ["The start date is a guess"],
      body: <p>We sing on Wednesdays.</p>,
    },
  ]}
  onReview={(id, approved, note) => save(id, approved, note)}
/>`,
  api: [
    {
      component: "SignOffDesk",
      props: [
        { name: "items", type: "ReviewItem[]", description: "The work that waits. After each answer the next one opens." },
        { name: "onReview", type: "(id: string, approved: boolean, note: string) => void", description: "Runs with the id, the answer and the note that was typed." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "ReviewItem",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "title", type: "string", description: "What it is." },
        { name: "kind", type: "string", description: `What sort of thing it is, such as "Table".` },
        { name: "body", type: "React.ReactNode", description: "The preview. Anything can go here." },
        { name: "flags", type: "string[]", description: "Things the agent wants you to know. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "↑ ↓", action: "Moves through the list." },
  ],
} satisfies Doc
