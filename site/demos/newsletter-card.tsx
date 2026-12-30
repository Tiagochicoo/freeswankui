import { NewsletterCard } from "@/components/swank/blocks/newsletter-card"
import { CoverArt } from "@/components/swank/cover-art"

export default function Demo() {
  return (
    <NewsletterCard
      title="A slow letter about fast trains"
      text="One long story, two maps and a timetable nobody needs. On the last Sunday of the month."
      topics={["Night trains", "Old stations", "Model railways", "Food on board"]}
      note="About 9,000 readers. Leave with one click."
      issue={{
        number: "Letter 41",
        title: "The station with a single platform and four clocks",
        lines: ["Why the clocks disagree", "Soup between two borders", "A map drawn from memory"],
        art: <CoverArt scene="sea" palette="moss" />,
      }}
    />
  )
}
