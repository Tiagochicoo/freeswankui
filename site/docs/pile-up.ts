import type { Doc } from "../doc-types"

export default {
  usage: `import { PileUp } from "@/components/swank/pile-up"

<PileUp>
  <section className="h-80 rounded-3xl bg-card">One</section>
  <section className="h-80 rounded-3xl bg-card">Two</section>
</PileUp>`,
  api: [
    {
      component: "PileUp",
      props: [
        { name: "children", type: "React.ReactNode", description: "One element per card." },
        { name: "top", type: "number", default: "24", description: "Pixels between the top of the scroll area and the pile." },
        { name: "step", type: "number", default: "14", description: "Pixels of each covered card that stay visible." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
