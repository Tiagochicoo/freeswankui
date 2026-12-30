import { ProductVersus } from "@/components/swank/blocks/product-versus"

export default function Demo() {
  return (
    <ProductVersus
      title="Which headphones?"
      rows={[
        { key: "hours", label: "Battery", unit: "hours", best: "high" },
        { key: "weight", label: "Weight", unit: "g", best: "low" },
        { key: "quiet", label: "Blocks noise" },
        { key: "cable", label: "Works with a cable" },
        { key: "pads", label: "Spare pads" },
        { key: "made", label: "Repairable for", unit: "years", best: "high" },
      ]}
      products={[
        {
          id: "1",
          name: "Attic",
          price: 145,
          kind: "headphones",
          color: "#6b6f7a",
          values: { hours: 28, weight: 240, quiet: false, cable: true, pads: "In the box", made: 10 },
        },
        {
          id: "2",
          name: "Tram",
          price: 210,
          kind: "headphones",
          color: "#b5485d",
          values: { hours: 41, weight: 265, quiet: true, cable: true, pads: "In the box", made: 10 },
        },
        {
          id: "3",
          name: "Forest",
          price: 175,
          kind: "headphones",
          color: "#4f7a64",
          values: { hours: 33, weight: 198, quiet: false, cable: true, pads: "$12 a pair", made: 7 },
        },
      ]}
    />
  )
}
