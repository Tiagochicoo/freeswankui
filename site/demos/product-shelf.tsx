import { ProductShelf } from "@/components/swank/blocks/product-shelf"

const rust = { name: "Rust", value: "#c96f4a" }
const lake = { name: "Lake", value: "#5b86a8" }
const fern = { name: "Fern", value: "#4f7a64" }
const plum = { name: "Plum", value: "#7a5c94" }
const honey = { name: "Honey", value: "#d9a441" }
const oat = { name: "Oat", value: "#d2b48c" }
export default function Demo() {
  return (
    <ProductShelf
      title="Things for a slow Sunday"
      onAdd={() => {}}
      items={[
        { id: "1", group: "Table", name: "Morning mug", note: "Holds two cups", price: 24, kind: "mug", colors: [rust, lake, fern] },
        { id: "2", group: "Light", name: "Reading lamp", note: "Warm, never bright", price: 89, was: 118, kind: "lamp", colors: [honey, plum] },
        { id: "3", group: "Table", name: "Three stem vase", note: "Heavy at the bottom", price: 46, kind: "vase", tag: "New", colors: [lake, rust] },
        { id: "4", group: "Room", name: "Window chair", note: "Fits one and a cat", price: 260, kind: "chair", colors: [fern, plum, rust] },
        { id: "5", group: "Out", name: "Market tote", note: "Carries twelve apples", price: 38, kind: "tote", colors: [oat, fern] },
        { id: "6", group: "Room", name: "Quiet clock", note: "No ticking at all", price: 62, kind: "clock", colors: [plum, lake] },
        {
          id: "7",
          group: "Room",
          name: "Attic headphones",
          note: "Long cable, soft pads",
          price: 145,
          kind: "headphones",
          soldOut: true,
          colors: [{ name: "Stone", value: "#6b6f7a" }],
        },
        { id: "8", group: "Out", name: "Trail bottle", note: "Cold until evening", price: 29, was: 34, kind: "bottle", colors: [lake, honey, rust] },
      ]}
    />
  )
}
