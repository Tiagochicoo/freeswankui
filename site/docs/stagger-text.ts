import type { Doc } from "../doc-types"

export default {
  usage: `import { StaggerText } from "@/components/swank/stagger-text"

<StaggerText text="Bread takes its time" />`,
  api: [
    {
      component: "StaggerText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "by", type: "\"letter\" | \"word\" | \"line\"", default: "\"letter\"", description: "What comes in at once. Lines are split at line breaks." },
        { name: "from", type: "\"below\" | \"above\" | \"blur\" | \"scale\"", default: "\"below\"", description: "Where each piece comes from." },
        { name: "delay", type: "number", description: "Milliseconds between pieces. The default depends on by." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
