import type { Doc } from "../doc-types"

export default {
  usage: `import { CoauthorDocument } from "@/components/swank/coauthor-document"

<CoauthorDocument
  title="Opening day plan"
  blocks={[
    { id: "1", text: "The new shop opens this spring." },
    { id: "2", text: "We open in the morning.", edit: { agent: "Nib", text: "Doors open at 8:00." } },
    { id: "3", text: "We expect 200 people.", comment: { agent: "Tally", text: "Plan for 260." } },
  ]}
  onAnswer={(id, accept) => save(id, accept)}
/>`,
  api: [
    {
      component: "CoauthorDocument",
      props: [
        { name: "title", type: "string", description: "The title of the document." },
        { name: "blocks", type: "DocBlock[]", description: "The paragraphs, in order." },
        { name: "onAnswer", type: "(id: string, accept: boolean) => void", description: "Runs with the paragraph and whether its new text was accepted." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "DocBlock",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "text", type: "string", description: "The text as it is now." },
        { name: "edit", type: "{ agent: string; text: string }", description: "A new version, which the agent types in place of the text. Buttons to accept or decline follow. Optional." },
        { name: "comment", type: "{ agent: string; text: string }", description: "A note in the margin. Optional." },
      ],
    },
  ],
} satisfies Doc
