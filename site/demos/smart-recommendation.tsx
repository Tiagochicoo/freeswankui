import { SmartRecommendation } from "@/components/swank/smart-recommendation"

export default function Demo() {
  return (
    <SmartRecommendation
      className="max-w-sm"
      label="Suggested next step"
      onAccept={() => {}}
      options={[
        {
          id: "1",
          title: "Move the launch email to Tuesday",
          reason: "Your last four Tuesday emails were opened 31% more than the Friday ones.",
          confidence: 86,
        },
        { id: "2", title: "Send it in two waves", reason: "A small first wave shows problems before everyone gets it.", confidence: 62 },
        { id: "3", title: "Keep Friday", reason: "It leaves no extra work, but fewer people will read it.", confidence: 40 },
      ]}
    />
  )
}
