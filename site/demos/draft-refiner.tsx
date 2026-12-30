import { DraftRefiner } from "@/components/swank/draft-refiner"

export default function Demo() {
  return (
    <DraftRefiner
      className="w-full max-w-sm"
      agent="Nib"
      goal={85}
      rounds={[
        {
          score: 41,
          draft: "Our museum offers a wide range of exciting experiences for the whole family.",
          critique: ["Could be about any museum", "Does not say what is new"],
        },
        { score: 66, draft: "The new wing shows 200 clocks, and visitors of all ages will enjoy them.", critique: ["The second half is filler"] },
        { score: 78, draft: "The new wing shows 200 clocks. Every one of them is running.", critique: ["Add when people can come"] },
        { score: 92, draft: "200 clocks, all running, none agreeing. The new wing opens on Friday at ten, more or less.", critique: [] },
      ]}
    />
  )
}
