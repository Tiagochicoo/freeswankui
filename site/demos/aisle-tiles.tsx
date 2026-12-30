import { AisleTiles } from "@/components/swank/blocks/aisle-tiles"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <AisleTiles
      heading={<SectionHeading align="left" title="Walk around the shop" />}
      aisles={[
        { title: "Sit down", text: "Chairs and stools", href: "#sit", kind: "chair", color: "#4f7a64", tint: "#d8e6d6", size: "tall" },
        { title: "Turn on a light", text: "Lamps for every corner", href: "#light", kind: "lamp", color: "#d9963a", tint: "#fbe7c3", size: "wide" },
        { title: "Tea first", text: "Mugs and pots", href: "#tea", kind: "mug", color: "#c96f4a", tint: "#f8dccd" },
        { title: "On time", text: "Clocks that behave", href: "#clocks", kind: "clock", color: "#7a5c94", tint: "#e6dcf0" },
        { title: "Flowers", text: "Vases", href: "#vases", kind: "vase", color: "#5b86a8", tint: "#d7e6f0" },
        { title: "Go outside", text: "Bags and bottles", href: "#out", kind: "tote", color: "#b98a5e", tint: "#efe3d2" },
      ]}
    />
  )
}
