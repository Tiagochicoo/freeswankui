import type { Doc } from "../doc-types"

export default {
  usage: `import { ExpandCard } from "@/components/swank/expand-card"

<ExpandCard title="Kyoto" details={<p>Three days are enough for the old town.</p>}>
  <span>Kyoto</span>
</ExpandCard>`,
  api: [
    {
      component: "ExpandCard",
      props: [
        { name: "title", type: "string", description: "Names the card and the open view." },
        { name: "details", type: "React.ReactNode", description: "What shows when it is open. Start it with the same picture as the card and the picture grows in place." },
        { name: "children", type: "React.ReactNode", description: "The closed card." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Runs when it opens and after it closes." },
        { name: "viewClassName", type: "string", description: "Classes for the open view, such as another max-w." },
        { name: "...props", type: "React.ComponentProps<\"button\">", description: "Everything else a button takes." },
      ],
    },
  ],
} satisfies Doc
