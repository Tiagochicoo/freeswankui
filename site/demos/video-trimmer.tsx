import * as React from "react"

import { type VideoPart, VideoTrimmer } from "@/components/swank/video-trimmer"

import clip from "../clip.webm"
import poster from "../clip.webp"

export default function Demo() {
  const [parts, setParts] = React.useState<VideoPart[]>()
  return (
    <div className="w-full max-w-xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <VideoTrimmer src={clip} poster={poster} label="Clouds over a drawn landscape" value={parts} onValueChange={setParts} />
    </div>
  )
}
