import { ShimmerText } from "@/components/swank/shimmer-text"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-6 text-sm font-medium">
      <ShimmerText className="text-muted-foreground">Reading 14 files</ShimmerText>
      <ShimmerText className="text-brand-600 dark:text-brand-400">Comparing prices</ShimmerText>
      <ShimmerText className="text-emerald-700 dark:text-emerald-400">Almost done</ShimmerText>
    </div>
  )
}
