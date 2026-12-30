import { FeatureRows } from "@/components/swank/blocks/feature-rows"
import { CoverArt } from "@/components/swank/cover-art"

export default function Demo() {
  return (
    <FeatureRows
      rows={[
        {
          label: "On the road",
          title: "The van knows the way home",
          text: "Give it the stops in any order. It finds the shortest day and leaves room for lunch.",
          points: ["New stops fit in while you drive", "Low bridges and narrow lanes avoided", "Customers get a time they can trust"],
          link: { label: "See a sample day", href: "#day" },
          picture: <CoverArt scene="dunes" palette="dawn" />,
        },
        {
          label: "At the depot",
          title: "Load it backwards, once",
          text: "A picture of the van shows which box goes in first. The last delivery is always at the front.",
          points: ["Heavy boxes low, fragile ones up", "Works for bikes and trailers too"],
          link: { label: "Try the loading plan", href: "#load" },
          picture: <CoverArt scene="tiles" palette="slate" />,
        },
      ]}
    />
  )
}
