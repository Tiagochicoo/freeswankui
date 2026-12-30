import type { Doc } from "../doc-types"

export default {
  usage: `import { FootnoteText } from "@/components/swank/footnote-text"

<FootnoteText
  sentences={[{ text: "Returns are free for 30 days.", source: 0 }]}
  sources={[{ title: "Returns policy", site: "Help center", passage: "Send items back **at no cost within 30 days**." }]}
/>`,
  api: [
    {
      component: "FootnoteText",
      props: [
        { name: "sentences", type: "{ text: string; source?: number }[]", description: "The answer in pieces. source is the position in sources." },
        { name: "sources", type: "{ title: string; site: string; passage: string }[]", description: "Put the matching words of a passage in **stars**." },
        { name: "defaultOpen", type: "number", default: "0", description: "The source that is open at the start, or -1 for none." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens the source of a sentence." },
  ],
} satisfies Doc
