import { InlineDiff } from "@/components/swank/inline-diff"

export default function Demo() {
  return (
    <InlineDiff
      className="max-w-md"
      parts={[
        "Our new oven ",
        { old: "will be arriving", next: "arrives", why: "Shorter and more direct" },
        " on Thursday. We bake ",
        { old: "", next: "every loaf ", why: "Says what you bake" },
        "by hand, ",
        { old: "utilizing", next: "using", why: "A plainer word" },
        " flour from a mill 12 km away. Come by for a taste",
        { old: " at your earliest convenience", next: "", why: "Not needed" },
        ".",
      ]}
    />
  )
}
