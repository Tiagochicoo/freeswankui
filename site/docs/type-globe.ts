import type { Doc } from "../doc-types"

export default {
  usage: `import { TypeGlobe } from "@/components/swank/type-globe"

<TypeGlobe text="OSLO LIMA ACCRA PERTH " />`,
  api: [
    {
      component: "TypeGlobe",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "rings", type: "number", default: "9", description: "How many rows of text." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes. The text color sets the color." },
      ],
    },
  ],
} satisfies Doc
