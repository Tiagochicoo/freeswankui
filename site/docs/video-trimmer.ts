import type { Doc } from "../doc-types"

export default {
  usage: `import { VideoTrimmer } from "@/components/swank/video-trimmer"

<VideoTrimmer src={src} label={label} onValueChange={onValueChange} />`,
  api: [
    {
      component: "VideoTrimmer",
      props: [
        { name: "src", type: "string", description: "The address of the video file." },
        { name: "poster", type: "string", description: "Shown until the video has loaded." },
        { name: "label", type: "string", description: "What the video shows, for screen readers." },
        { name: "value", type: "VideoPart[]", description: "The parts to keep, in order. Leave it out to keep everything." },
        { name: "onValueChange", type: "(value: VideoPart[]) => void", description: "Called with the new value." },
      ],
    },
  ],
} satisfies Doc
