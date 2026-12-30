import { Droplets, Leaf, Snowflake } from "lucide-react"

import { Accordion } from "@/components/swank/accordion"

export default function Demo() {
  return (
    <Accordion
      look="cards"
      className="max-w-md"
      defaultOpen={["frost"]}
      items={[
        {
          id: "water",
          title: "Watering",
          detail: "Twice a week",
          icon: <Droplets />,
          children: "Water in the morning, at the soil and not on the leaves. Skip a day when it has rained.",
        },
        {
          id: "frost",
          title: "Cold nights",
          detail: "Below 4 °C",
          icon: <Snowflake />,
          children: "Cover the lemon trees with fleece before sunset and take it off once the sun is up. Pots go against the south wall.",
        },
        {
          id: "feed",
          title: "Feeding",
          detail: "March to September",
          icon: <Leaf />,
          children: "Half a cup of plant food for each bed, once a month. More than that burns the roots.",
        },
      ]}
    />
  )
}
