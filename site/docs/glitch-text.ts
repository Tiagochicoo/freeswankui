import type { Doc } from "../doc-types"

export default {
  usage: `import { GlitchText } from "@/components/swank/glitch-text"

<GlitchText text="Made with care" />`,
  api: [
    {
      component: "GlitchText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "always", type: "boolean", default: "false", description: "Glitches without a pointer." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
