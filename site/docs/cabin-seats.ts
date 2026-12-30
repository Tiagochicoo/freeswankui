import type { Doc } from "../doc-types"

export default {
  usage: `import { CabinSeats } from "@/components/swank/cabin-seats"

<CabinSeats cabin={cabin} travelers={travelers} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "CabinSeats",
      props: [
        { name: "cabin", type: "CabinClass[]", description: "The parts of the cabin, from front to back." },
        { name: "travelers", type: "CabinTraveler[]", description: "Everyone who needs a seat." },
        { name: "value", type: "Record<string, string>", description: 'The seat of each traveler, by traveler id, such as { ana: "12A" }.' },
        { name: "onValueChange", type: "(value: Record<string, string>) => void", description: "Called with the new value." },
        { name: "taken", type: "string[]", description: 'Seats that are gone, such as ["3A", "3B"].' },
        { name: "exitRows", type: "number[]", description: "Rows beside an exit. They have more legroom." },
        { name: "exitPrice", type: "number", default: "0", description: "Added to the price of a seat in an exit row." },
        { name: "wings", type: "[from: number, to: number]", description: "First and last row over the wings." },
        { name: "formatPrice", type: "(price: number) => string", description: "Turns a price into text." },
      ],
    },
  ],
} satisfies Doc
