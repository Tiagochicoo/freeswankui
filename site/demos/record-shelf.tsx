import * as React from "react"

import { RecordShelf } from "@/components/swank/record-shelf"
import { images } from "../sample-images"

const albums = [
  { src: images[7].src, title: "Night Bay", by: "The Lanterns" },
  { src: images[4].src, title: "Red Canyon", by: "Dry Season" },
]

export default function Demo() {
  const [playing, setPlaying] = React.useState<string | null>("Night Bay")
  return <RecordShelf albums={albums.map((album) => ({ ...album, playing: album.title === playing, onSelect: () => setPlaying(album.title === playing ? null : album.title) }))} />
}
