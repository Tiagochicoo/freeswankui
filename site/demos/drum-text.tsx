import { DrumText } from "@/components/swank/drum-text"

export default function Demo() {
  return (
    <DrumText lines={["Plan the trip", "Pack the bag", "Miss the train", "Walk instead", "Get there anyway"]} className="max-w-xl text-4xl sm:text-5xl" />
  )
}
