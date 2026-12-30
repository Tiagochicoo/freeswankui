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
  /** Names the two lines. */ names?: [now: string, before: string]
  legend?: boolean
  /** Height of the plot in pixels. */ height?: number
  className?: string
}

export function TrendChart({
  title,
  labels,
  values,
  previous,
  kind = "area",
  format,
  names = ["This period", "Period before"],
  legend,
  height,
  className,
}: TrendChartProps) {
  if (kind === "spark") return <Sparkline values={values} label={title} className={cn("w-full", className)} style={{ height: height ?? 48 }} />
  if (kind === "bars")
    return (
      <BarChart
        title={title}
        data={labels.map((label, i) => ({ label, primary: values[i], secondary: previous?.[i] }))}
        primaryLabel={names[0]}
        secondaryLabel={previous && names[1]}
        format={format}
        legend={legend}
        height={height}
        className={className}
      />
    )
  return (
    <LineChart
      title={title}
      labels={labels}
      area={kind === "area"}
      format={format}
      legend={legend}
      height={height}
      className={className}
      series={[
        { label: names[0], values },
        ...(previous ? [{ label: names[1], values: previous, dashed: true, color: "var(--muted-foreground)" }] : []),
      ]}
    />
  )
}
