import { Baby, Bike, CloudRain, Phone, Ruler, Sun, Tent, Wrench } from "lucide-react"

import { MegaNavbar } from "@/components/swank/blocks/mega-navbar"
import { CoverArt } from "@/components/swank/cover-art"

export default function Demo() {
  return (
    <div className="h-120 w-full">
      <MegaNavbar
        brand={
          <>
            <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <Bike className="size-4" />
            </span>
            Tandem
          </>
        }
        action={{ label: "Book a ride", href: "#book" }}
        links={[
          { label: "Prices", href: "#prices" },
          { label: "Journal", href: "#journal" },
        ]}
        groups={[
          {
            label: "Tours",
            links: [
              { title: "Half a day", text: "Up to 25 flat kilometers", href: "#half", icon: <Sun /> },
              { title: "Weekend", text: "Two nights by the river", href: "#weekend", icon: <Tent /> },
              { title: "With children", text: "Trailers and long lunches", href: "#kids", icon: <Baby /> },
            ],
            feature: {
              title: "The orchard loop",
              text: "Ripe from the first of May",
              href: "#orchard",
              art: <CoverArt scene="hills" palette="moss" />,
            },
          },
          {
            label: "Help",
            links: [
              { title: "Bike sizes", text: "Measure once, ride well", href: "#sizes", icon: <Ruler /> },
              { title: "Rain plan", text: "Move your day for free", href: "#rain", icon: <CloudRain /> },
              { title: "On the road", text: "A mechanic in 40 minutes", href: "#road", icon: <Wrench /> },
              { title: "Talk to us", text: "Every day until eight", href: "#talk", icon: <Phone /> },
            ],
          },
        ]}
      />
      <div className="mx-auto max-w-3xl px-5 pt-24 text-center">
        <p className="text-3xl font-semibold tracking-[-0.03em]">Two seats, one pace</p>
        <p className="mt-3 text-muted-foreground">Open a menu above to see the panels.</p>
      </div>
    </div>
  )
}
