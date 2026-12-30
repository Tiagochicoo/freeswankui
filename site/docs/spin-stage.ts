import type { Doc } from "../doc-types"

export default {
  usage: `import { SpinStage } from "@/components/swank/spin-stage"

<SpinStage
  images={photos}
  imageClassName="h-56 w-40 rounded-xl"
  pose={(offset) => ({ transform: \`translateX(\${offset * 110}%)\`, opacity: 1 - Math.abs(offset) / 4 })}
/>`,
  api: [
    {
      component: "SpinStage",
      props: [
        { name: "images", type: "{ src: string; alt: string }[]", description: "The pictures, in order." },
        { name: "pose", type: "(offset: number, count: number, box: { width: number; height: number }) => Pose", description: "Places a picture. offset 0 is in front, 1 is the next one." },
        { name: "label", type: "string", default: "\"Gallery\"", description: "Names the gallery for screen readers." },
        { name: "drift", type: "number", default: "0.25", description: "Pictures per second when nobody touches it." },
        { name: "snap", type: "boolean", default: "false", description: "Settles on a picture after a throw." },
        { name: "dragWidth", type: "number", default: "170", description: "Pixels to drag for one picture." },
        { name: "vertical", type: "boolean", default: "false", description: "Drags up and down." },
        { name: "imageClassName", type: "string", description: "Size and shape of each picture." },
        { name: "captions", type: "boolean", default: "false", description: "Writes the name of the picture in front, taken from its alt text, under the gallery." },
        { name: "onActiveChange", type: "(index: number) => void", description: "Runs when another picture comes to the front." },
        { name: "reflect", type: "boolean", default: "false", description: "A soft mirror image under each picture." },
        { name: "...props", type: "Omit<React.ComponentProps<\"div\">, \"children\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
