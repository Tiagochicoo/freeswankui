import type { Doc } from "../doc-types"

export default {
  usage: `import { Accordion } from "@/components/swank/accordion"

<Accordion items={items} />`,
  api: [
    {
      component: "Accordion",
      props: [
        { name: "items", type: "AccordionItem[]", description: "The rows to show, in order." },
        { name: "multiple", type: "boolean", description: "Lets several rows stay open." },
        { name: "defaultOpen", type: "string[]", description: "Ids of the rows that start open." },
        { name: "open", type: "string[]", description: "Pass both to control it yourself." },
        { name: "onOpenChange", type: "(open: string[]) => void", description: "" },
        {
          name: "look",
          type: '"lines" | "cards"',
          default: '"lines"',
          description: '"lines" sits on the page, "cards" gives every row its own box.',
        },
        { name: "level", type: "2 | 3 | 4", default: "3", description: "The heading level of the row titles." },
      ],
    },
  ],
} satisfies Doc
