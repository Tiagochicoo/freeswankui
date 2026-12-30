import type { Doc } from "../doc-types"

export default {
  usage: `import { CardStack } from "@/components/swank/card-stack"

<CardStack label="Notes">
  <div className="h-48 w-72 rounded-2xl border bg-card p-5">First</div>
  <div className="h-48 w-72 rounded-2xl border bg-card p-5">Second</div>
</CardStack>`,
  api: [
    {
      component: "CardStack",
      props: [
        { name: "children", type: "React.ReactNode", description: "One element per card, all the same size." },
        { name: "label", type: "string", description: "Names the stack for screen readers." },
        { name: "onChange", type: "(index: number) => void", description: "Runs with the index of the card that is now on top." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
