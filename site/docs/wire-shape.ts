import type { Doc } from "../doc-types"

export default {
  usage: `import { WireShape } from "@/components/swank/wire-shape"

<WireShape shape="torus" className="size-64 text-indigo-500" />`,
  api: [
    {
      component: "WireShape",
      props: [
        { name: "shape", type: "\"icosahedron\" | \"cube\" | \"octahedron\" | \"torus\"", default: "\"icosahedron\"", description: "What to draw." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes. The text color sets the color." },
      ],
    },
  ],
} satisfies Doc
