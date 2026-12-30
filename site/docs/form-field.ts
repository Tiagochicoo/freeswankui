import type { Doc } from "../doc-types"

export default {
  usage: `import { FormField } from "@/components/swank/form-field"

<FormField label={label}>...</FormField>`,
  api: [
    {
      component: "FormField",
      props: [
        { name: "label", type: "string", description: "The text above the control." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "Replaces the hint while it is set." },
        { name: "required", type: "boolean", description: "Marks the field as required." },
        { name: "optional", type: "boolean", description: "Marks the field as optional." },
        { name: "count", type: "{ value: number; max: number }", description: "Shows a counter under the control. It turns red past max." },
        { name: "children", type: "(props: ControlProps) => React.ReactNode", description: "Spread the props you get onto the control." },
      ],
    },
  ],
} satisfies Doc
