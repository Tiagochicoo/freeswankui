import { CtaPanel } from "@/components/swank/blocks/cta-panel"
import { CoverArt } from "@/components/swank/cover-art"

export default function Demo() {
  return (
    <div className="w-full">
      <CtaPanel
        title="The night train leaves at ten past nine"
        text="Fall asleep in one country, have breakfast in another."
        primary={{ label: "Reserve a bunk", href: "#book" }}
        secondary={{ label: "See the route", href: "#route" }}
        note="Change your date until noon, at no cost"
        art={<CoverArt scene="hills" palette="night" />}
      />
      <CtaPanel
        title="Send your first parcel by bike"
        primary={{ label: "Get a price", href: "#price" }}
        secondary={{ label: "How it works", href: "#how" }}
      />
    </div>
  )
}
