import { StoryPlayer } from "@/components/swank/story-player"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <StoryPlayer
      className="w-50"
      author={{ name: "Leela Varma", note: "3 days away" }}
      stories={[
        { ...images[0], title: "Day one", text: "Sand in every shoe." },
        { ...images[3], title: "Day two", text: "We took the long ridge." },
        { ...images[7], title: "Day three", text: "Swimming after dark." },
      ]}
    />
  )
}
