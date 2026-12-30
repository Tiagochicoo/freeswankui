import { OrderArchive } from "@/components/swank/blocks/order-archive"

export default function Demo() {
  return (
    <OrderArchive
      orders={[
        {
          id: "K-20719",
          date: "12 May",
          total: 142,
          state: "On its way",
          items: [
            { name: "Three stem vase", kind: "vase", color: "#5b86a8" },
            { name: "Morning mug", kind: "mug", color: "#c96f4a" },
          ],
        },
        { id: "K-19882", date: "3 April", total: 260, state: "Delivered", items: [{ name: "Window chair", kind: "chair", color: "#4f7a64" }] },
        {
          id: "K-18340",
          date: "19 January",
          total: 156,
          state: "Delivered",
          items: [
            { name: "Reading lamp", kind: "lamp", color: "#d9a441" },
            { name: "Market tote", kind: "tote", color: "#d2b48c" },
            { name: "Trail bottle", kind: "bottle", color: "#7a5c94" },
          ],
        },
        { id: "K-17006", date: "2 December", total: 62, state: "Returned", items: [{ name: "Quiet clock", kind: "clock", color: "#b5485d" }] },
      ]}
    />
  )
}
