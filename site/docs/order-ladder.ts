import type { Doc } from "../doc-types"

export default {
  usage: `import { OrderLadder } from "@/components/swank/order-ladder"

<OrderLadder bids={bids} asks={asks} last={last} />`,
  api: [
    {
      component: "OrderLadder",
      props: [
        { name: "bids", type: "LadderLevel[]", description: "Offers to buy, best price first." },
        { name: "asks", type: "LadderLevel[]", description: "Offers to sell, best price first." },
        { name: "last", type: "number", description: "The last price something was traded at." },
        { name: "move", type: '"up" | "down"', description: "Where the last trade went compared to the one before." },
        { name: "rows", type: "number", default: "8", description: "How many prices to show on each side." },
        { name: "steps", type: "number[]", description: "Joins prices into steps of this size. The person can pick a larger one." },
        { name: "onPick", type: '(price: number, side: "buy" | "sell") => void', description: "Called with the price someone presses." },
        { name: "unit", type: "string", default: '"units"', description: 'What is traded, such as "ALD".' },
      ],
    },
  ],
} satisfies Doc
