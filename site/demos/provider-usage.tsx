import { ProviderUsage } from "@/components/swank/provider-usage"

export default function Demo() {
  return (
    <ProviderUsage
      className="w-full max-w-md"
      usage={[
        {
          provider: "Tidemark AI",
          models: [
            { name: "Deep", Tokens: 41e6, Cost: 610, Requests: 8200 },
            { name: "Balanced", Tokens: 62e6, Cost: 310, Requests: 31000 },
          ],
        },
        {
          provider: "Willow Labs",
          models: [
            { name: "Spark", Tokens: 88e6, Cost: 92, Requests: 64000 },
            { name: "Beam", Tokens: 14e6, Cost: 140, Requests: 2900 },
          ],
        },
        { provider: "On this computer", models: [{ name: "Brook 8B", Tokens: 22e6, Cost: 0, Requests: 12000 }] },
      ]}
    />
  )
}
