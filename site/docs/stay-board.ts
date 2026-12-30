import type { Doc } from "../doc-types"

export default {
  usage: `import { StayBoard } from "@/components/swank/stay-board"

<StayBoard rooms={rooms} stays={stays} onStaysChange={onStaysChange} start={start} />`,
  api: [
    {
      component: "StayBoard",
      props: [
        { name: "rooms", type: "HotelRoom[]", description: "The rows, in order." },
        { name: "onRoomsChange", type: "(rooms: HotelRoom[]) => void", description: "Called when someone marks a room as clean or not." },
        { name: "stays", type: "HotelStay[]", description: "All stays. Those outside the shown days are left out." },
        {
          name: "onStaysChange",
          type: "(stays: HotelStay[]) => void",
          description: "Called when a stay moves, gets longer or shorter, or checks in or out.",
        },
        { name: "start", type: "Date", description: "The first day on the board." },
        { name: "days", type: "number", default: "12", description: "How many days to show." },
        { name: "today", type: "number", default: "0", description: "Which day is today, counted from the first day." },
      ],
    },
  ],
} satisfies Doc
