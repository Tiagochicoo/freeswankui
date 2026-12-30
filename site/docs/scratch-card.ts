import type { Doc } from "../doc-types"

export default {
  usage: `import { ScratchCard } from "@/components/swank/scratch-card"

<ScratchCard onReveal={claim}>
  <p>WELCOME20</p>
</ScratchCard>`,
  api: [
    {
      component: "ScratchCard",
      props: [
        { name: "children", type: "React.ReactNode", description: "What is under the foil." },
        { name: "hint", type: "string", default: "\"Scratch here\"", description: "Printed on the foil." },
        { name: "onReveal", type: "() => void", description: "Runs once enough foil is gone, or the button is used." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
