import type { Doc } from "../doc-types"

export default {
  usage: `import { CrowdText } from "@/components/swank/crowd-text"

<CrowdText text="Made with care" />`,
  api: [
    {
      component: "CrowdText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "people", type: "{ name: string; color: string }[]", description: "Who is there. Four to six works best." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
