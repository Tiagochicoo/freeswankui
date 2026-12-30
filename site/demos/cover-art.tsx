import { CoverArt } from "@/components/swank/cover-art"

const list = [
  ["hills", "dawn"],
  ["sea", "tide"],
  ["arches", "clay"],
  ["orbits", "night"],
  ["tiles", "moss"],
  ["dunes", "slate"],
] as const
export default function Demo() {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-3 sm:grid-cols-3">
      {list.map(([scene, palette]) => (
        <div key={scene} className="aspect-square overflow-hidden rounded-2xl">
          <CoverArt scene={scene} palette={palette} />
        </div>
      ))}
    </div>
  )
}
