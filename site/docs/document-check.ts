import type { Doc } from "../doc-types"

export default {
  usage: `import { DocumentCheck } from "@/components/swank/document-check"

<DocumentCheck
  file="invoice.pdf"
  fields={[
    { id: "1", label: "Total", value: "$1,240.00", quote: "Total due **$1,240.00** including tax", page: 1, sure: 0.96 },
  ]}
  onDone={(fields) => save(fields)}
/>`,
  api: [
    {
      component: "DocumentCheck",
      props: [
        { name: "file", type: "string", description: "The name of the document." },
        { name: "fields", type: "ExtractedField[]", description: "What the agent read. The one it is least sure about opens first." },
        { name: "onDone", type: "(fields: ExtractedField[]) => void", description: "Runs with all fields and their corrected values once every one is checked." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "ExtractedField",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "What the value is." },
        { name: "value", type: "string", description: "What the agent read." },
        { name: "quote", type: "string", description: "The words around it. Put the value between double asterisks to mark it." },
        { name: "page", type: "number", description: "The page it is on." },
        { name: "sure", type: "number", description: "0 to 1." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Confirms the value in the text field and goes on to the next." },
  ],
} satisfies Doc
