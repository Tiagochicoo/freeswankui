import type { Doc } from "../doc-types"

export default {
  usage: `import { FareCalendar } from "@/components/swank/fare-calendar"

<FareCalendar fares={fares} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "FareCalendar",
      props: [
        {
          name: "fares",
          type: "Record<string, number>",
          description: 'Lowest price for a day, by date, such as { "2026-05-04": 89 }. Days without a price can\'t be picked.',
        },
        {
          name: "returnFares",
          type: "Record<string, number>",
          default: "fares",
          description: "Prices for the way back. Uses `fares` when left out.",
        },
        { name: "value", type: "{ out?: string; back?: string }", description: 'The chosen days, as "2026-05-04".' },
        { name: "onValueChange", type: "(value: { out?: string; back?: string }) => void", description: "Called with the new value." },
        {
          name: "month",
          type: "string",
          description: 'The month to start with, such as "2026-05". Uses the month of the first price when left out.',
        },
        { name: "formatPrice", type: "(price: number) => string", description: "Turns a price into text." },
      ],
    },
  ],
} satisfies Doc
