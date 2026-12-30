import type { Doc } from "../doc-types"

export default {
  usage: `import { FormField } from "@/components/swank/form-field"

<FormField label={label}>...</FormField>`,
  api: [
    {
      component: "FormField",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "Replaces the hint while it is set." },
        { name: "required", type: "boolean", description: "Marks the field as required." },
        { name: "optional", type: "boolean", description: "Marks the field as optional." },
        { name: "count", type: "{ value: number; max: number }", description: "" },
        { name: "children", type: "(props: ControlProps) => React.ReactNode", description: "Spread the props you get onto the control." },
      ],
    },
  ],
} satisfies Doc
