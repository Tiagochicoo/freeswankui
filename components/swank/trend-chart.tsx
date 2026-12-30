import { BarChart } from "@/components/swank/bar-chart"
import { LineChart } from "@/components/swank/line-chart"
import { Sparkline } from "@/components/swank/sparkline"
import { cn } from "@/lib/utils"

export type TrendChartProps = {
  title: string
  labels: string[]
  values: number[]
  /** The same period before, drawn quieter. */ previous?: number[]
  kind?: "line" | "area" | "bars" | "spark"
  format?: (value: number) => string
  className?: string
}

export function TrendChart({ title, labels, values, previous, kind = "area", format, className }: TrendChartProps) {
  if (kind === "spark") return <Sparkline values={values} label={title} className={cn("h-12 w-full", className)} />
  if (kind === "bars")
    return (
      <BarChart
        title={title}
        data={labels.map((label, i) => ({ label, primary: values[i], secondary: previous?.[i] }))}
        primaryLabel="This period"
        secondaryLabel={previous && "Period before"}
        format={format}
        className={className}
      />
    )
  return (
    <LineChart
      title={title}
      labels={labels}
      area={kind === "area"}
      format={format}
      className={className}
      series={[
        { label: "This period", values },
        ...(previous ? [{ label: "Period before", values: previous, dashed: true, color: "var(--muted-foreground)" }] : []),
      ]}
    />
  )
}
