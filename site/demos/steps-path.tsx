import { StepsPath } from "@/components/swank/blocks/steps-path"
import { CoverArt } from "@/components/swank/cover-art"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <StepsPath
      heading={<SectionHeading title="From attic to stage in four evenings" />}
      steps={[
        {
          title: "Bring the instrument",
          text: "A dusty accordion, a guitar with three strings, anything that once made a sound.",
          time: "20 minutes",
          picture: <CoverArt scene="arches" palette="clay" />,
        },
        {
          title: "Find out what it needs",
          text: "We open it together. Most of the time it is felt, glue or a spider.",
          time: "One evening",
          picture: <CoverArt scene="orbits" palette="slate" />,
        },
        {
          title: "Learn one song",
          text: "Not a scale, a song. You choose it, and we make it playable.",
          time: "Two evenings",
          picture: <CoverArt scene="dunes" palette="tide" />,
        },
        {
          title: "Play it for somebody",
          text: "On the last evening there are chairs, soup and a kind audience.",
          picture: <CoverArt scene="hills" palette="dawn" />,
        },
      ]}
    />
  )
}
