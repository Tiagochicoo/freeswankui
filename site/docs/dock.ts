import type { Doc } from "../doc-types"

export default {
  usage: `import { Dock } from "@/components/swank/dock"

<Dock items={[{ label: "Home", icon: <Home />, href: "/" }]} />`,
  api: [
    {
      component: "Dock",
      props: [
        { name: "items", type: "{ label: string; icon: React.ReactNode; href?: string; onSelect?: () => void; active?: boolean; color?: string; badge?: number }[]", description: "The icons. A color turns one into a tile, and a badge puts a small count in its corner." },
        { name: "size", type: "number", default: "44", description: "The width of an icon at rest, in pixels." },
        { name: "zoom", type: "number", default: "1.6", description: "How much bigger the nearest icon gets." },
        { name: "...props", type: "React.ComponentProps<\"nav\">", description: "Everything else a nav takes." },
      ],
    },
  ],
} satisfies Doc
