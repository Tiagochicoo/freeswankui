import { EstimateCheck } from "@/components/swank/estimate-check"

export default function Demo() {
  return (
    <EstimateCheck
      className="max-w-3xl"
      steps={[
        { id: "1", title: "Read the old contract", planned: 10, actual: 8 },
        {
          id: "2",
          title: "List the changes",
          planned: 20,
          actual: 34,
          why: "The scan had two missing pages, so the agent asked the archive for a new one.",
        },
        { id: "3", title: "Translate the annex", actual: 16, why: "Nobody knew the annex was in Danish." },
        { id: "4", title: "Compare with market rates", planned: 25, actual: 21 },
        { id: "5", title: "Draft a second version", planned: 15 },
        { id: "6", title: "Write the summary", planned: 12, actual: 12 },
      ]}
    />
  )
}
