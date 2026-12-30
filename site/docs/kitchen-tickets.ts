import type { Doc } from "../doc-types"

export default {
  usage: `import { KitchenTickets } from "@/components/swank/kitchen-tickets"

<KitchenTickets tickets={tickets} onTicketsChange={onTicketsChange} />`,
  api: [
    {
      component: "KitchenTickets",
      props: [
        { name: "tickets", type: "KitchenTicket[]", description: "All orders, also the ones that already left, so they can be brought back." },
        {
          name: "onTicketsChange",
          type: "(tickets: KitchenTicket[]) => void",
          description: "Called when a dish is ticked or a ticket is sent or brought back.",
        },
        { name: "warnAfter", type: "[soon: number, late: number]", description: "Minutes until a ticket turns amber, and then red." },
      ],
    },
  ],
} satisfies Doc
