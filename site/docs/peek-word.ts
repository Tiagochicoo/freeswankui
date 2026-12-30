import type { Doc } from "../doc-types"

export default {
  usage: `import { PeekWord } from "@/components/swank/peek-word"

<p>We spent a week by the <PeekWord src="/lake.jpg" alt="The lake at dawn">lake</PeekWord>.</p>`,
  api: [
    {
      component: "PeekWord",
      props: [
        { name: "src", type: "string", description: "The picture." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "children", type: "React.ReactNode", description: "The word or phrase." },
        { name: "href", type: "string", description: "Makes the word a link." },
        { name: "caption", type: "string", description: "A line under the photo." },
        { name: "open", type: "boolean", default: "false", description: "Shows the photo without a pointer." },
        { name: "...props", type: "React.ComponentProps<\"a\">", description: "Everything else a link takes." },
      ],
    },
  ],
} satisfies Doc
