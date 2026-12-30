import type { Doc } from "../doc-types"

export default {
  usage: `import { HallSeats } from "@/components/swank/hall-seats"

<HallSeats areas={areas} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "HallSeats",
      props: [
        { name: "areas", type: "HallArea[]", description: "The parts of the hall, each with its own price." },
        { name: "value", type: "string[]", description: "The current value." },
        { name: "onValueChange", type: "(value: string[]) => void", description: "Called with the new value." },
        { name: "taken", type: "string[]", description: "Seats that are gone." },
        { name: "most", type: "number", default: "6", description: "The most seats one person can take." },
        { name: "formatPrice", type: "(price: number) => string", description: "Turns a price into text." },
      ],
    },
  ],
} satisfies Doc
