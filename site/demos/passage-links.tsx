import { type SourceField, PassageLinks } from "@/components/swank/passage-links"

const text =
  "Hello,\n\nPlease send six bags of whole wheat flour to the shop on Tannery Street. We need them by January 8, before the holiday weekend.\n\nCall Carla if the gate is closed.\n\nBarley Row"
const fields: SourceField[] = [
  { name: "Customer", type: "text", value: "Barley Row", from: "Barley Row" },
  { name: "Item", type: "text", value: "Whole wheat flour", from: "whole wheat flour" },
  { name: "Amount", type: "number", value: "6", from: "six bags" },
  { name: "Due", type: "date", value: "2027-01-08", from: "January 8" },
  { name: "Order number", type: "text" },
]
export default function Demo() {
  return <PassageLinks className="max-w-3xl" text={text} fields={fields} />
}
