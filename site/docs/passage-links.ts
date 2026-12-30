import type { Doc } from "../doc-types"

export default {
  usage: `import { PassageLinks } from "@/components/swank/passage-links"

<PassageLinks
  text={letter}
  fields={[{ name: "Due", type: "date", value: "2027-01-08", from: "January 8" }]}
/>`,
  api: [
    {
      component: "PassageLinks",
      props: [
        { name: "text", type: "string", description: "The document." },
        { name: "fields", type: "SourceField[]", description: "What was found. from is the exact words in the text. A field without a value says that it is missing." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
} satisfies Doc
