import type { Doc } from "../doc-types"

export default {
  usage: `import { WavePlayer } from "@/components/swank/wave-player"

<WavePlayer src="/interview.mp3" title="Interview" by="Carla" />`,
  api: [
    {
      component: "WavePlayer",
      props: [
        { name: "src", type: "string", description: "The audio file." },
        { name: "title", type: "string", description: "The name of the track." },
        { name: "by", type: "string", description: "Who made it." },
        { name: "peaks", type: "number[]", description: "Heights of the bars from 0 to 1. Leave it out to read them from the file." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
