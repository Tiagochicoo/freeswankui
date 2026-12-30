import { ScoreCutoff } from "@/components/swank/score-cutoff"

export default function Demo() {
  return (
    <ScoreCutoff
      className="w-full max-w-md"
      query="Can I return a washed apron?"
      chunks={[
        { id: "1", text: "Wash linen aprons at 40 degrees", source: "Care guide", similarity: 0.91, relevance: 0.34 },
        { id: "2", text: "Washed items get store credit", source: "Returns policy", similarity: 0.84, relevance: 0.97 },
        { id: "3", text: "Aprons come in four colors", source: "Catalogue", similarity: 0.82, relevance: 0.08 },
        { id: "4", text: "Returns are free for 30 days", source: "Returns policy", similarity: 0.77, relevance: 0.88 },
        { id: "5", text: "Store credit never expires", source: "Help center", similarity: 0.61, relevance: 0.71 },
      ]}
    />
  )
}
