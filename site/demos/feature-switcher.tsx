import { ArrowLeftRight, CalendarDays, NotebookPen, PencilRuler } from "lucide-react"

import { FeatureSwitcher } from "@/components/swank/blocks/feature-switcher"
import { CoverArt } from "@/components/swank/cover-art"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <FeatureSwitcher
      heading={<SectionHeading title="A garden plan that changes its mind with the weather" />}
      items={[
        {
          title: "Draw your beds",
          text: "Trace them on a photo from above. We work out the sun for every corner.",
          icon: <PencilRuler />,
          picture: <CoverArt scene="tiles" palette="moss" />,
        },
        {
          title: "Plant in the right week",
          text: "Dates move when the forecast does, and we tell you why.",
          icon: <CalendarDays />,
          picture: <CoverArt scene="hills" palette="moss" />,
        },
        {
          title: "Swap with neighbors",
          text: "Too many courgettes? Somebody two streets away has plums.",
          icon: <ArrowLeftRight />,
          picture: <CoverArt scene="dunes" palette="clay" />,
        },
        {
          title: "Remember last year",
          text: "Notes come back on the day you need them.",
          icon: <NotebookPen />,
          picture: <CoverArt scene="orbits" palette="night" />,
        },
      ]}
    />
  )
}
