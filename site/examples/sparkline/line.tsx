import { Sparkline } from "@/components/swank/sparkline"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <Sparkline label="Rising" values={[2, 4, 3, 6, 5, 8]} className="h-8 w-24 text-emerald-600 dark:text-emerald-400" />
      <Sparkline label="Falling" values={[8, 7, 7, 4, 5, 2]} className="h-8 w-24 text-red-600 dark:text-red-400" />
      <Sparkline label="Flat" area={false} values={[4, 5, 4, 5, 4, 5]} className="h-8 w-24 text-muted-foreground" />
    </div>
  )
}
