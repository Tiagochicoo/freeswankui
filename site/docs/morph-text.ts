import type { Doc } from "../doc-types"

export default {
  usage: `import { MorphText } from "@/components/swank/morph-text"

<MorphText words={["Design", "Designers", "Trends"]} />`,
  api: [
    {
      component: "MorphText",
      props: [
        { name: "words", type: "string[]", description: "The words to go through." },
        { name: "hold", type: "number", default: "2200", description: "Milliseconds each word stays." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
