import { PricingPlans } from "@/components/swank/blocks/pricing-plans"
import { SectionHeading } from "@/components/swank/section-heading"

export default function Demo() {
  return (
    <PricingPlans
      heading={<SectionHeading title="Pay for the bees you have">Every plan counts all your hives. Sensors are yours to keep.</SectionHeading>}
      plans={[
        {
          id: "a",
          name: "Balcony",
          text: "For a first colony",
          monthly: 0,
          yearly: 0,
          action: "Start free",
          features: ["1 hive", "Weight once a day", "Swarm warning"],
        },
        {
          id: "b",
          name: "Orchard",
          text: "For people who sell the honey",
          monthly: 19,
          yearly: 15,
          best: "Most beekeepers",
          action: "Choose Orchard",
          features: ["Up to 25 hives", "Weight every hour", "Swarm and theft warning", "Harvest forecast", "Labels for your jars"],
        },
        {
          id: "c",
          name: "Valley",
          text: "For clubs and research",
          monthly: 64,
          yearly: 49,
          action: "Choose Valley",
          features: ["Any number of hives", "Shared notebook", "Raw data to download", "A person to call"],
        },
      ]}
    />
  )
}
