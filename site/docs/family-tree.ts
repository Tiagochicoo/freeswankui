import type { Doc } from "../doc-types"

export default {
  usage: `import { FamilyTree } from "@/components/swank/family-tree"

<FamilyTree root={root} onValueChange={onValueChange} />`,
  api: [
    {
      component: "FamilyTree",
      props: [
        { name: "root", type: "FamilyBranch", description: "The oldest person, with their partner and children inside." },
        { name: "value", type: "string", description: "The id of the chosen person." },
        { name: "onValueChange", type: "(value?: string) => void", description: "Called with the new value." },
        { name: "label", type: "string", default: '"Family tree"', description: "The accessible name." },
      ],
    },
  ],
} satisfies Doc
