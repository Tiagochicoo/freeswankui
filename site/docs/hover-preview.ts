import type { Doc } from "../doc-types"

export default {
  usage: `import { HoverPreview } from "@/components/swank/hover-preview"

<p>We spent a week by the <HoverPreview src="/lake.jpg" alt="The lake at dawn">lake</HoverPreview>.</p>`,
  api: [
    {
      component: "HoverPreview",
      props: [
        { name: "src", type: "string", description: "The picture." },
        { name: "alt", type: "string", description: "Describes the picture." },
        { name: "children", type: "React.ReactNode", description: "The word or phrase." },
        { name: "href", type: "string", description: "Makes the word a link." },
        { name: "...props", type: "React.ComponentProps<\"a\">", description: "Everything else a link takes." },
      ],
    },
  ],
} satisfies Doc
