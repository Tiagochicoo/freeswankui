import type { Doc } from "../doc-types"

export default {
  usage: `import { LineChart } from "@/components/swank/line-chart"

<LineChart
  legend
  title="Revenue by month"
  labels={["Jan", "Feb", "Mar"]}
  format={(value) => \`$\${value}k\`}
  series={[
    { label: "This year", values: [18, 22, 21] },
    { label: "Last year", values: [15, 17, 19], dashed: true, color: "var(--muted-foreground)" },
  ]}
/>`,
  examples: [
    {
      file: "switcher",
      title: "Switch the style",
      description: "LineChart and BarChart take the same data, so one object can feed an area, lines and bars. Add bare for a plain trend, or use Sparkline inside a row of text.",
    },
  ],
  api: [
    {
      component: "LineChart",
      props: [
        { name: "title", type: "string", description: "Names the chart and its table for screen readers." },
        { name: "labels", type: "string[]", description: "One label per point. Labels that would touch are left out." },
        {
          name: "series",
          type: "{ label: string; values: number[]; color?: string; dashed?: boolean }[]",
          description: "One entry per line. A shorter list of values ends its line early.",
        },
        { name: "area", type: "boolean", default: "true", description: "Fills the space under solid lines." },
        {
          name: "curve",
          type: `"smooth" | "straight" | "step"`,
          default: `"smooth"`,
          description: "Smooth lines pass through every value and never swing past one.",
        },
        {
          name: "fit",
          type: "boolean",
          default: "false",
          description: "Starts the scale near the lowest value instead of at 0, for things like a share price.",
        },
        { name: "legend", type: "boolean", default: "false", description: "Adds a legend above the lines." },
        { name: "bare", type: "boolean", default: "false", description: "Hides the scale and grid." },
        {
          name: "format",
          type: "(value: number) => string",
          default: "1,234",
          description: "Turns a number into its label in the readout, the scale and the table.",
        },
        {
          name: "formatTick",
          type: "(value: number) => string",
          description: "For the scale, when it needs a shorter format. Without a format, 12,500 shows as 12.5K.",
        },
        { name: "height", type: "number", default: "208", description: "Height of the plot in pixels, with its labels." },
        { name: "empty", type: "React.ReactNode", default: "No data yet", description: "Shown when there is nothing to draw." },
        { name: "...props", type: `React.ComponentProps<"figure">`, description: "Everything a figure takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Reads the item before or after." },
    { keys: "Home, End", action: "Reads the first or last item." },
    { keys: "Esc", action: "Closes the readout." },
  ],
} satisfies Doc
