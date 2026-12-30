import { ParcelTracker } from "@/components/swank/blocks/parcel-tracker"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(100000, 2600)
  return (
    <ParcelTracker
      order="K-20719"
      arrives="Arriving on Thursday"
      at={1 + (tick % 4)}
      help={{ label: "I will not be home", href: "#away" }}
      stops={[
        { title: "Packed", place: "Mill Lane workshop", time: "Mon 16:20" },
        { title: "On the night train", place: "Track 3", time: "Tue 22:05" },
        { title: "Sorted", place: "Depot south", time: "Wed 6:40" },
        { title: "On a cargo bike", place: "Ridden by Anouk", time: "Thu 9:15" },
        { title: "Delivered", place: "Your front door", time: "Thu" },
      ]}
      items={[
        { name: "Three stem vase", count: 1, kind: "vase", color: "#5b86a8" },
        { name: "Morning mug", count: 4, kind: "mug", color: "#c96f4a" },
      ]}
    />
  )
}
