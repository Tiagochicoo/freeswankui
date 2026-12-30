import type { Doc } from "../doc-types"

export default {
  usage: `import { SectionHeading } from "@/components/swank/section-heading"

<SectionHeading label="For small choirs" title="Rehearse less, sing more">
  Everyone gets their own part to practice at home.
</SectionHeading>`,
  examples: [
    { file: "side", title: "At the side", description: "Left aligned, with a link across from the title." },
  ],
  api: [
    {
      component: "SectionHeading",
      props: [
        { name: "title", type: `React.ReactNode`, description: "The heading. It breaks into lines of even length." },
        { name: "label", type: `string`, description: "A small line above the title." },
        { name: "children", type: `React.ReactNode`, description: "The lead text under the title." },
        { name: "align", type: `"center" | "left"`, default: `"center"`, description: "In the middle, or at the side." },
        { name: "action", type: `React.ReactNode`, description: "A link or a button. Across from the title when left aligned, under the text when centered." },
        { name: "as", type: `"h1" | "h2" | "h3"`, default: `"h2"`, description: "The heading level." },
        { name: "size", type: `"sm" | "md" | "lg"`, description: "How large it is set. Large for an h1 and medium for the rest, unless you choose." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
} satisfies Doc
