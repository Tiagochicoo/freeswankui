import { InferenceTrace } from "@/components/swank/inference-trace"

export default function Demo() {
  return (
    <InferenceTrace
      className="w-full max-w-md"
      tokens={184}
      firstWord={2}
      phases={[
        { label: "Load model", ms: 420 },
        { label: "Read prompt", ms: 310 },
        { label: "Write", ms: 2280 },
        { label: "Finish", ms: 90 },
      ]}
    />
  )
}
