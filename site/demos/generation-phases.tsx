import { GenerationPhases } from "@/components/swank/generation-phases"

export default function Demo() {
  return (
    <GenerationPhases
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
