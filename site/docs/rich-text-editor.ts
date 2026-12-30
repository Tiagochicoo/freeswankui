import type { Doc } from "../doc-types"

export default {
  usage: `import { RichTextEditor } from "@/components/swank/rich-text-editor"

<RichTextEditor label={label} />`,
  api: [
    {
      component: "RichTextEditor",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "defaultValue", type: "string", default: '""', description: "HTML to start with. It is cleaned before it is shown." },
        {
          name: "onValueChange",
          type: "(html: string) => void",
          description: "Called with clean HTML after every change. Clean it again on your server before you show it to others.",
        },
        { name: "placeholder", type: "string", default: '"Write, or press / for blocks"', description: "Shown while the field is empty." },
        { name: "footer", type: "React.ReactNode", description: "What to show at the end of the bar under the text." },
      ],
    },
  ],
} satisfies Doc
