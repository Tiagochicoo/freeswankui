import type { Doc } from "../doc-types"

export default {
  usage: `import { AddressSearch } from "@/components/swank/address-search"

<AddressSearch onSearch={onSearch} onValueChange={onValueChange} />`,
  api: [
    {
      component: "AddressSearch",
      props: [
        { name: "label", type: "string", default: '"Address"', description: "The accessible name, shown when the component has a visible label." },
        {
          name: "onSearch",
          type: "(query: string) => Promise<Address[]>",
          description: "Looks up addresses for the typed text. Connect your address service here.",
        },
        { name: "value", type: "Address", description: "The chosen address." },
        { name: "onValueChange", type: "(value?: Address) => void", description: "Called with the new value." },
        { name: "minLength", type: "number", default: "3", description: "How many letters to wait for before looking." },
        { name: "placeholder", type: "string", default: '"Start with the street"', description: "Shown while the field is empty." },
      ],
    },
  ],
} satisfies Doc
