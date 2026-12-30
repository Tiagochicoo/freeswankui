import type { Doc } from "../doc-types"

export default {
  usage: `import { DrumText } from "@/components/swank/drum-text"

<DrumText lines={["Plan the trip", "Pack the bag", "Walk instead"]} className="text-5xl" />`,
  api: [
    {
      component: "DrumText",
      props: [
        { name: "lines", type: "string[]", description: "One line per face." },
        { name: "mode", type: "\"auto\" | \"scroll\"", default: "\"auto\"", description: "Turns on its own, or with the page as it scrolls by." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
