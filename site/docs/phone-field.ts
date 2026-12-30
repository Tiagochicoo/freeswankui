import type { Doc } from "../doc-types"

export default {
  usage: `import { PhoneField } from "@/components/swank/phone-field"

<PhoneField label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "PhoneField",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "string", description: 'The full number, such as "+351912345678". Empty while there are no digits.' },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "defaultCountry", type: "string", default: '"US"', description: "Two-letter code of the country to start with." },
        { name: "countries", type: "string[]", description: "Limits the list to these two-letter codes." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "A message that replaces the hint and marks the field as wrong." },
        { name: "required", type: "boolean", description: "Marks the field as required." },
        { name: "optional", type: "boolean", description: "Marks the field as optional." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
      ],
    },
  ],
} satisfies Doc
