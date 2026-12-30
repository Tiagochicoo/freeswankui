import { HeroCollage } from "@/components/swank/blocks/hero-collage"
import { CoverArt } from "@/components/swank/cover-art"

export default function Demo() {
  return (
    <HeroCollage
      title="Sleep somewhere with a story"
      text="Lighthouses, signal boxes and one retired submarine. Every stay is looked after by the person who saved it."
      action={{ label: "Find a night", href: "#stays" }}
      pictures={[
        { node: <CoverArt scene="dunes" palette="clay" />, caption: "Watchtower, Tarifa" },
        { node: <CoverArt scene="arches" palette="tide" />, caption: "Boat house, Bergen" },
        { node: <CoverArt scene="hills" palette="dawn" />, caption: "Shepherd's hut, Skye" },
        { node: <CoverArt scene="sea" palette="night" />, caption: "Lighthouse, Gotland" },
        { node: <CoverArt scene="orbits" palette="slate" />, caption: "Star camp, Alentejo" },
      ]}
      figures={[
        { value: "318", label: "places to stay" },
        { value: "24", label: "countries" },
        { value: "1", label: "submarine" },
      ]}
    />
  )
}
