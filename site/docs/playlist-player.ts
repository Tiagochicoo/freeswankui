import type { Doc } from "../doc-types"

export default {
  usage: `import { PlaylistPlayer } from "@/components/swank/playlist-player"

<PlaylistPlayer title={title} cover={cover} tracks={tracks} />`,
  api: [
    {
      component: "PlaylistPlayer",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "by", type: "string", description: "" },
        { name: "cover", type: "React.ReactNode", description: "The artwork, any element that fills its box." },
        { name: "tracks", type: "PlaylistTrack[]", description: "Required." },
        { name: "onTrackChange", type: "(track: PlaylistTrack) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
