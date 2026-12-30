import { TokenPaths } from "@/components/swank/token-paths"

export default function Demo() {
  return (
    <TokenPaths
      className="max-w-4xl"
      sources={[
        { label: "Instructions", tokens: { Deep: 180000, Quick: 120000 } },
        { label: "Tool results", tokens: { Deep: 420000, Quick: 160000 } },
        { label: "Saved notes", tokens: { Quick: 140000 } },
        { label: "Questions", tokens: { Deep: 90000, Quick: 80000 } },
      ]}
      models={[
        { name: "Deep", price: 15 },
        { name: "Quick", price: 1.5 },
      ]}
      outcomes={[
        { label: "Answered", tone: "green", share: { Deep: 0.78, Quick: 0.7 } },
        { label: "Tried again", tone: "amber", share: { Deep: 0.15, Quick: 0.18 } },
        { label: "Cancelled", tone: "red", share: { Deep: 0.07, Quick: 0.12 } },
      ]}
    />
  )
}
