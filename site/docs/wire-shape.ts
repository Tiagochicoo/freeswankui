import type { Doc } from "../doc-types"

export default {
  usage: `import { WireShape } from "@/components/swank/wire-shape"

<WireShape shape="torus" className="size-80" />`,
  examples: [
    { file: "bare", title: "Frame and color", description: "Leave the glass out for a plain frame. The text color sets the metal and `colors` sets the glass." },
  ],
  api: [
    {
      component: "WireShape",
      props: [
        { name: "shape", type: `"icosahedron" | "cube" | "octahedron" | "torus"`, default: `"icosahedron"`, description: "What to draw." },
        { name: "colors", type: "[string, string, string]", default: `["#4f46e5", "#ec4899", "#fdba74"]`, description: "Three CSS colors for the glass and the light it throws on the frame." },
        { name: "core", type: "boolean", default: "true", description: "Shows the glass inside the frame." },
        { name: "speed", type: "number", default: "1", description: "1 is the normal pace. At 0 it moves only when someone spins it." },
        { name: "label", type: "string", default: `"Turning icosahedron"`, description: "Names it for screen readers. The arrow keys spin it." },
        { name: "...props", type: `Omit<React.ComponentProps<"div">, "children">`, description: "Everything else a div takes. Set the size with a class, and the metal with the text color." },
      ],
    },
  ],
} satisfies Doc
