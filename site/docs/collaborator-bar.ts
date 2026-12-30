import type { Doc } from "../doc-types"

export default {
  usage: `import { CollaboratorBar } from "@/components/swank/collaborator-bar"

<CollaboratorBar people={people} />`,
  api: [
    {
      component: "CollaboratorBar",
      props: [
        { name: "people", type: "Collaborator[]", description: "Required." },
        { name: "following", type: "string", description: "The person whose view you follow." },
        { name: "onFollow", type: "(id: string | undefined) => void", description: "Called with undefined to stop." },
        { name: "max", type: "number", default: "4", description: "The highest allowed value." },
        { name: "children", type: "React.ReactNode", description: "Anything after the people, such as a share button." },
      ],
    },
  ],
} satisfies Doc
