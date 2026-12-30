import type { Doc } from "../doc-types"

export default {
  usage: `import { ContributionChart } from "@/components/swank/contribution-chart"

<ContributionChart title="commits this year" unit="commits" values={lastYear} end={today} />`,
  api: [
    {
      component: "ContributionChart",
      props: [
        { name: "title", type: "string", description: "Follows the total, so write it in lower case." },
        { name: "values", type: "number[]", description: "One number per day, oldest first." },
        { name: "end", type: "Date", description: "The last day shown." },
        { name: "view", type: `"grid" | "bars"`, default: `"grid"`, description: "Flat squares or raised bars." },
        { name: "unit", type: "string", description: "Names one day in the readout, such as commits." },
        { name: "...props", type: `React.ComponentProps<"figure">`, description: "Everything a figure takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Goes back or forward a week." },
    { keys: "↑ ↓", action: "Goes back or forward a day." },
    { keys: "Esc", action: "Closes the readout." },
  ],
} satisfies Doc
