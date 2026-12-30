import type { Doc } from "../doc-types"

export default {
  usage: `import { ImageSwap } from "@/components/swank/image-swap"

<ImageSwap effect="burn" images={photos} className="h-80 w-full rounded-2xl" />`,
  api: [
    {
      component: "ImageSwap",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "effect", type: "\"liquid\" | \"burn\" | \"pixels\" | \"blinds\"", default: "\"liquid\"", description: "How one picture turns into the next." },
        { name: "index", type: "number", description: "Shows this picture. Leave it out and it changes on its own and on click." },
        { name: "hold", type: "number", default: "3200", description: "Milliseconds each picture stays." },
        { name: "duration", type: "number", default: "1100", description: "Milliseconds per change." },
        { name: "...props", type: "Omit<React.ComponentProps<\"button\">, \"children\">", description: "Everything else a button takes." },
      ],
    },
  ],
} satisfies Doc
