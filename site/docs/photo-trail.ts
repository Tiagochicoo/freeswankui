import type { Doc } from "../doc-types"

export default {
  usage: `import { PhotoTrail } from "@/components/swank/photo-trail"

<PhotoTrail images={photos} className="h-96">
  <h2 className="relative">Our year in pictures</h2>
</PhotoTrail>`,
  api: [
    {
      component: "PhotoTrail",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "gap", type: "number", default: "70", description: "Pixels between two pictures." },
        { name: "idle", type: "boolean", default: "false", description: "Moves on its own until the pointer arrives. Handy for previews." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes. Children stay on top." },
      ],
    },
  ],
} satisfies Doc
