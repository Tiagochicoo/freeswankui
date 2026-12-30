import type { Doc } from "../doc-types"

export default {
  usage: `import { OutputFields } from "@/components/swank/output-fields"

<OutputFields
  fields={[
    { id: "a", name: "dish", kind: "text", required: true },
    { id: "b", name: "servings", kind: "number", required: false },
  ]}
  onFieldsChange={setFields}
/>`,
  api: [
    {
      component: "OutputFields",
      props: [
        { name: "title", type: "string", default: `"Returns"`, description: "The heading." },
        { name: "fields", type: "OutputField[]", description: "What the step returns. An empty list says that it returns plain text." },
        { name: "onFieldsChange", type: "(fields: OutputField[]) => void", description: "Runs with the new list after every change." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "OutputField",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "name", type: "string", description: "The name of the field. Spaces turn into underscores while typing." },
        { name: "kind", type: "FieldKind", description: "The type, picked from a menu." },
        { name: "required", type: "boolean", description: "The step must always return it." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the name, the type, required and remove." },
  ],
} satisfies Doc
