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
        { name: "cover", type: "string", description: "Address of the artwork." },
        { name: "skip", type: "number", default: "10", description: "Seconds the two arrows jump." },
        { name: "color", type: "string", default: "\"#6366f1\"", description: "Color of the part that has played." },
        { name: "onEnded", type: "() => void", description: "Runs when the track is over." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
