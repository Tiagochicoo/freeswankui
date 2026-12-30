import type { Doc } from "../doc-types"

export default {
  usage: `import { SpringText } from "@/components/swank/spring-text"

<SpringText text="Made with care" />`,
  api: [
    {
      component: "SpringText",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "reach", type: "number", default: "110", description: "How close the pointer has to be, in pixels." },
        { name: "strength", type: "number", default: "1", description: "How far letters move." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
