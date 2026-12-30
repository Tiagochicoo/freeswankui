import type { Doc } from "../doc-types"

export default {
  usage: `import { Letters } from "@/components/swank/letters"

<Letters text="Every letter on its own">
  {(letter, index) => <span key={index} className="inline-block hover:-translate-y-1">{letter}</span>}
</Letters>`,
  api: [
    {
      component: "Letters",
      props: [
        { name: "text", type: "string", description: "The words to show. Screen readers get them as plain text." },
        { name: "children", type: "(letter: string, index: number, count: number) => React.ReactNode", description: "Draws one letter. Return an inline-block element with a key." },
        { name: "...props", type: "Omit<React.ComponentProps<\"span\">, \"children\">", description: "Everything else a span takes." },
      ],
    },
  ],
} satisfies Doc
