import { CommitTrail } from "@/components/swank/commit-trail"

export default function Demo() {
  return (
    <CommitTrail
      className="max-w-md"
      commits={[
        {
          id: "a41f9c2",
          message: "Add gift cards to the shop",
          kind: "Feature",
          author: "Ana Beck",
          when: "4m",
          added: 212,
          removed: 18,
          files: ["shop/gift-card.tsx", "shop/cart.tsx"],
        },
        {
          id: "77b0e1d",
          message: "Round totals the right way",
          kind: "Fix",
          author: "Idris Kaplan",
          when: "1h",
          added: 9,
          removed: 4,
          files: ["lib/money.ts", "lib/money.test.ts"],
        },
        {
          id: "0c3d5aa",
          message: "Bring in the new checkout",
          kind: "Merge",
          author: "Mina Okoye",
          when: "3h",
          added: 640,
          removed: 301,
          files: ["checkout/index.tsx", "checkout/address.tsx", "checkout/pay.tsx"],
        },
        {
          id: "9be2147",
          message: "Explain how refunds work",
          kind: "Docs",
          author: "Leela Varma",
          when: "1d",
          added: 41,
          removed: 2,
          files: ["docs/refunds.md"],
        },
        {
          id: "5d18f30",
          message: "Remove the old cart",
          kind: "Cleanup",
          author: "Ana Beck",
          when: "2d",
          added: 0,
          removed: 388,
          files: ["shop/old-cart.tsx"],
        },
      ]}
    />
  )
}
