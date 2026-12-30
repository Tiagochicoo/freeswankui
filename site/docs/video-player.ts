import type { Doc } from "../doc-types"

export default {
  usage: `import { VideoPlayer } from "@/components/swank/video-player"

<VideoPlayer title={title} src={src} />`,
  api: [
    {
      component: "VideoPlayer",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "src", type: "string | { src: string; type: string }[]", description: "One address, or several formats in the order to try them." },
        { name: "poster", type: "string", description: "" },
        {
          name: "captions",
          type: "{ src: string; label: string; language: string }[]",
          description: "WebVTT files. The first one is used when captions are turned on.",
        },
        { name: "chapters", type: "VideoChapter[]", description: "" },
      ],
    },
  ],
} satisfies Doc
