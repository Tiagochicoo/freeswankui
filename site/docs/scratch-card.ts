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
        { name: "brush", type: "number", default: "34", description: "Width of a scratch in pixels." },
        { name: "threshold", type: "number", default: "0.45", description: "Share of the foil that has to go before the rest fades." },
        { name: "revealed", type: "boolean", default: "false", description: "Shows the card already open, for a prize that was claimed before. Change the key to print a new foil." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
