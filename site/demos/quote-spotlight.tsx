import { QuoteSpotlight } from "@/components/swank/blocks/quote-spotlight"
import { CoverArt } from "@/components/swank/cover-art"

export default function Demo() {
  return (
    <QuoteSpotlight
      quotes={[
        {
          name: "Julia Stone",
          role: "Runs a repair cafe in Leeds",
          text: "People used to bring me a toaster and an apology. Now they bring a toaster, the right screwdriver and a cake.",
          result: { value: "1,260", label: "things saved from the bin" },
          art: <CoverArt scene="arches" palette="clay" />,
        },
        {
          name: "Ryo Tanabe",
          role: "Teaches physics",
          text: "My class fixed a radio and refused to go to lunch. I have been a teacher for nineteen years and that was new.",
          result: { value: "28 of 28", label: "radios playing again" },
          art: <CoverArt scene="orbits" palette="tide" />,
        },
        {
          name: "Ana Beck",
          role: "Keeps the village hall",
          text: "The map told me a woman two doors down had the exact same boiler. We share a spare part now, and a recipe.",
          art: <CoverArt scene="hills" palette="dawn" />,
        },
      ]}
    />
  )
}
