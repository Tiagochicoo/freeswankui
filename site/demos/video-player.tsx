import { VideoPlayer } from "@/components/swank/video-player"

import clip from "../clip.webm"
import poster from "../clip.webp"

const captions = `WEBVTT

00:00.000 --> 00:05.500
We left the lake before the wind woke up.

00:06.500 --> 00:11.500
By noon there was nothing but pines.

00:12.500 --> 00:17.500
Then the trees stopped, and the sand began.

00:18.500 --> 00:24.500
At night the bay kept the last of the light.`

export default function Demo() {
  return (
    <VideoPlayer
      className="max-w-2xl"
      title="Four days on foot"
      src={[{ src: clip, type: "video/webm" }]}
      poster={poster}
      captions={[{ src: `data:text/vtt,${encodeURIComponent(captions)}`, label: "English", language: "en" }]}
      chapters={[
        { title: "The lake", start: 0 },
        { title: "Pines", start: 6.5 },
        { title: "Dunes", start: 12.5 },
        { title: "Night bay", start: 18.5 },
      ]}
    />
  )
}
