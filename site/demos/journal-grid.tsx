import { JournalGrid } from "@/components/swank/blocks/journal-grid"
import { CoverArt } from "@/components/swank/cover-art"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <JournalGrid
      heading={<SectionHeading align="left" title="Notes from the weather hut" />}
      posts={[
        {
          topic: "Clouds",
          title: "The cloud that came back every Tuesday",
          text: "For nine weeks the same shape stood over the ridge. Then somebody looked at the bread oven in the valley.",
          author: "Britt Nyholm",
          date: "12 March",
          minutes: 9,
          href: "#1",
          art: <CoverArt scene="hills" palette="slate" />,
        },
        {
          topic: "Tools",
          title: "A barometer made from a jam jar",
          text: "Four parts, one balloon, surprisingly right.",
          author: "Ryo Tanabe",
          date: "4 March",
          minutes: 4,
          href: "#2",
          art: <CoverArt scene="orbits" palette="tide" />,
        },
        {
          topic: "People",
          title: "Forty years of writing down the wind",
          text: "Every morning at six, in the same green book.",
          author: "Leela Varma",
          date: "27 February",
          minutes: 12,
          href: "#3",
          art: <CoverArt scene="dunes" palette="clay" />,
        },
        {
          topic: "Clouds",
          title: "Fog has an address",
          text: "Why the third bend is always white.",
          author: "Tom Reed",
          date: "19 February",
          minutes: 6,
          href: "#4",
          art: <CoverArt scene="sea" palette="slate" />,
        },
      ]}
    />
  )
}
