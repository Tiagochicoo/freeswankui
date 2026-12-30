import { BatonPass } from "@/components/swank/baton-pass"
import { useSteps } from "@/components/swank/elapsed-time"

export default function Demo() {
  const [tick] = useSteps(100000, 1700)
  return (
    <BatonPass
      className="w-full max-w-sm"
      task="Subtitles for episode 12"
      at={tick % 6}
      runners={[
        { agent: "Echo", job: "Listens", adds: "Transcript with 412 lines" },
        { agent: "Nib", job: "Edits", adds: "Shorter lines, no filler words" },
        { agent: "Sage", job: "Translates", adds: "Spanish and Turkish versions" },
        { agent: "Baton", job: "Uploads", adds: "Files on the video page" },
      ]}
    />
  )
}
