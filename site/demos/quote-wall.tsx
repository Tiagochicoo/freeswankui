import { QuoteWall } from "@/components/swank/blocks/quote-wall"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <QuoteWall
      heading={<SectionHeading title="Words from the workshop">We asked people what changed after their first pair.</SectionHeading>}
      quotes={[
        {
          name: "Leela Varma",
          role: "Nurse, night shifts",
          stars: 5,
          text: "I stopped thinking about my feet. That is the best thing I can say about a shoe.",
        },
        {
          name: "Tom Reed",
          role: "Walks to work",
          stars: 4,
          text: "They took a week to soften, exactly like the note in the box said. Since then I have worn them through two winters, one wedding and a very long queue for bread.",
        },
        { name: "Romy Keller", role: "Dance teacher", stars: 5, text: "Resoled twice, still mine." },
        {
          name: "Idris Kaplan",
          role: "Postal worker",
          stars: 5,
          text: "Eleven kilometers a day. My old pair lasted four months, these are at nineteen. I sent them a photo and they sent me laces.",
        },
        { name: "Mina Okoye", role: "Bought one pair", stars: 5, text: "The size guide asked how I stand, not only how long my foot is." },
        { name: "Ryo Tanabe", role: "Cook", stars: 4, text: "Good grip on a wet kitchen floor. I would like them in green, please." },
        { name: "Britt Nyholm", role: "Retired sailor", stars: 5, text: "My granddaughter has asked to inherit them." },
        { name: "Carla Pinto", role: "Architect", stars: 5, text: "Quiet shoes. You only hear the floor." },
      ]}
    />
  )
}
