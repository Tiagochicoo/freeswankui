import type { Doc } from "../doc-types"

export default {
  usage: `import { ContrastChecker } from "@/components/swank/contrast-checker"

<ContrastChecker text={text} background={background} onColorsChange={onColorsChange} />`,
  api: [
    {
      component: "ContrastChecker",
      props: [
        { name: "text", type: "string", description: 'The text color, such as "#1d4ed8".' },
        { name: "background", type: "string", description: "The color behind it." },
        {
          name: "onColorsChange",
          type: "(colors: { text: string; background: string }) => void",
          description: "Called with both colors when one changes.",
        },
        { name: "sample", type: "string", default: '"Can you read this?"', description: "The words in the preview." },
      ],
    },
  ],
} satisfies Doc
