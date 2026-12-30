import { DeepResearchProgress } from "@/components/swank/deep-research-progress"

export default function Demo() {
  return (
    <DeepResearchProgress
      className="max-w-3xl"
      startAt={3}
      speed={1600}
      question="Should the bakery open a second shop in Porto?"
      sources={[
        { title: "Shop rents by street", site: "City Office", section: 0 },
        { title: "Bakeries that opened in 2026", site: "Trade Weekly", section: 1 },
        { title: "Foot traffic near the station", site: "Tram Maps", section: 0 },
        { title: "What bread costs in Porto", site: "Price Watch", section: 1 },
        { title: "Baker wages in the north", site: "Labor Desk", section: 2 },
        { title: "Loans for small shops", site: "Elm Credit Union", section: 2 },
      ]}
      sections={[
        { title: "Location", text: "Streets near the station see 9,000 people a day. Rent there is 20% lower than in Lisbon." },
        { title: "Competition", text: "Four bakeries opened this year, and none of them sells sourdough. Prices are close to yours." },
        { title: "Cost", text: "Two bakers and an oven come to about $9,400 a month. A small loan would cover the first year." },
      ]}
    />
  )
}
