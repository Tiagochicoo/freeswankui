import * as React from "react"

import { CoverArt } from "@/components/swank/cover-art"
import { PlaylistPlayer, type PlaylistTrack } from "@/components/swank/playlist-player"

import { makeTune } from "../tunes"

const songs = [
  {
    id: "ferry",
    title: "Last ferry",
    length: 16,
    notes: [3, 7, 10, 15, 12, 10, 7, 5, 3, 7, 12, 10, 8, 7, 5, 3, 7, 10, 12, 15, 17, 15, 12, 10, 8, 12, 15, 12, 10, 7, 5, 3],
    bass: [3, 0, 8, 10],
  },
  {
    id: "snow",
    title: "Snow on the roof",
    length: 12,
    notes: [12, 10, 7, 10, 12, 15, 12, 10, 7, 5, 3, 5, 7, 10, 7, 5, 3, 0, 3, 5, 7, 5, 3, 3],
    bass: [0, 5, 3],
  },
  {
    id: "oven",
    title: "The oven is on",
    length: 14,
    notes: [0, 4, 7, 4, 9, 7, 4, 2, 0, 4, 7, 12, 11, 9, 7, 4, 5, 9, 12, 9, 7, 4, 2, 4, 0, 4, 2, 0],
    bass: [0, 9, 5, 7],
  },
  {
    id: "lamp",
    title: "Reading lamp",
    length: 12,
    notes: [7, 7, 10, 12, 10, 7, 5, 7, 3, 3, 7, 10, 7, 5, 3, 5, 0, 3, 5, 7, 5, 3, 0, 0],
    bass: [0, 8, 3],
  },
]

export default function Demo() {
  const [tracks, setTracks] = React.useState<PlaylistTrack[]>([])
  React.useEffect(() => {
    const made = songs.map(({ notes, bass, ...song }) => ({ ...song, src: makeTune(notes, bass) }))
    setTracks(made)
    return () => made.forEach((track) => URL.revokeObjectURL(track.src))
  }, [])
  return (
    <PlaylistPlayer
      title="Songs for short days"
      by="The Low Tide Trio"
      cover={<CoverArt scene="orbits" palette="night" className="size-full" />}
      tracks={tracks}
    />
  )
}
