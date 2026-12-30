import type { Doc } from "../doc-types"

export default {
  usage: `import { StoryPlayer } from "@/components/swank/story-player"

<StoryPlayer stories={[{ src: "/one.jpg", alt: "Boats at low tide", title: "Day one" }]} />`,
  api: [
    {
      component: "StoryPlayer",
      props: [
        { name: "stories", type: "{ src: string; alt: string; title?: string; text?: string }[]", description: "One picture per story." },
        { name: "seconds", type: "number", default: "5", description: "How long each story shows." },
        { name: "onEnd", type: "() => void", description: "Runs after the last one. Without it, they start over." },
        { name: "author", type: "{ name: string; note?: string; avatar?: string }", description: "Whose stories these are, at the top." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
