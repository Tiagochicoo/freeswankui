import type { Doc } from "../doc-types"

export default {
  usage: `import { NeonText } from "@/components/swank/neon-text"

<NeonText text="Noodles till two" />`,
  api: [
    {
      component: "NeonText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "color", type: "string", default: "\"#d946ef\"", description: "The color of the glow." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
