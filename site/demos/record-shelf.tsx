import { RecordShelf } from "@/components/swank/record-shelf"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <RecordShelf
      albums={[
        { src: images[7].src, title: "Night Bay", by: "The Lanterns" },
        { src: images[4].src, title: "Red Canyon", by: "Dry Season" },
      ]}
    />
  )
}
