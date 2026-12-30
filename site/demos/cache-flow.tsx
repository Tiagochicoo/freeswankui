import { CacheFlow } from "@/components/swank/cache-flow"

export default function Demo() {
  return (
    <CacheFlow
      className="max-w-4xl"
      saved="$214 this week"
      sources={[
        { label: "Website chat", requests: 4200, hits: 0.71 },
        { label: "Phone app", requests: 2600, hits: 0.58 },
        { label: "Email", requests: 900, hits: 0.22 },
      ]}
    />
  )
}
