import type { Doc } from "../doc-types"

export default {
  usage: `import { Separator } from "@/components/swank/separator"

<Separator />
<Separator>or</Separator>
<Separator orientation="vertical" />`,
  api: [
    {
      component: "Separator",
      props: [
        { name: "orientation", type: `"horizontal" | "vertical"`, default: `"horizontal"`, description: "A vertical line takes the height of the flex row it is in." },
        { name: "children", type: `React.ReactNode`, description: "Text on a horizontal line." },
        { name: "align", type: `"start" | "center" | "end"`, default: `"center"`, description: "Where the text sits." },
        { name: "fade", type: `boolean`, default: `false`, description: "Lets the ends of the line melt away." },
        { name: "decorative", type: `boolean`, default: `false`, description: "Hides it from screen readers. Use it if a heading already says that something new starts." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
} satisfies Doc
