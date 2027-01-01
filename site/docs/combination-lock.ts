import type { Doc } from "../doc-types"

export default {
  usage: `import { CombinationLock } from "@/components/swank/combination-lock"

<CombinationLock code={code} />`,
  api: [
    {
      component: "CombinationLock",
      props: [
        {
          name: "code",
          type: "string",
          description: "The digits that open it. Anyone can find them in the page, so use this for fun and not for real secrets.",
        },
        { name: "defaultValue", type: "string", description: "The digits it starts on." },
        { name: "onOpen", type: "() => void", description: "Called once it opens." },
        {
          name: "label",
          type: "string",
          default: '"Combination lock"',
          description: "The accessible name, shown when the component has a visible label.",
        },
      ],
    },
  ],
} satisfies Doc
