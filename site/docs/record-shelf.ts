import type { Doc } from "../doc-types"

export default {
  usage: `import { RecordShelf } from "@/components/swank/record-shelf"

<RecordShelf albums={[{ src: "/cover.jpg", title: "Night bay", by: "The Lanterns" }]} />`,
  api: [
    {
      component: "RecordShelf",
      props: [
        { name: "albums", type: "{ src: string; title: string; by: string; onSelect?: () => void }[]", description: "The covers, with their names." },
        { name: "...props", type: "Omit<React.ComponentProps<\"ul\">, \"children\">", description: "Everything else a ul takes." },
      ],
    },
  ],
} satisfies Doc
