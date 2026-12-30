import type { Doc } from "../doc-types"

export default {
  usage: `import { TokenForecast } from "@/components/swank/token-forecast"

<TokenForecast
  title="Tokens per week"
  past={[18, 21, 24]}
  forecast={[{ low: 20, likelyLow: 24, mid: 27, likelyHigh: 30, high: 35 }]}
  limit={{ value: 40, label: "Plan" }}
/>`,
  api: [
    {
      component: "TokenForecast",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "past", type: "number[]", description: "Use per week so far, oldest first." },
        { name: "forecast", type: "{ low; likelyLow; mid; likelyHigh; high }[]", description: "Weeks ahead, each with a wide and a narrow range." },
        { name: "note", type: "{ week: number; label: string }", description: "Points at one week." },
        { name: "unit", type: "string", description: "Follows the numbers." },
        { name: "labels", type: "string[]", description: "One per week, past and ahead. Without them, weeks count from now." },
        { name: "limit", type: "{ value: number; label: string }", description: "Draws a line at a limit, such as a plan." },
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
