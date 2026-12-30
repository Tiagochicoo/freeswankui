import { type SourceField, SourceMap } from "@/components/swank/source-map"

const text =
  "Hello,\n\nPlease send six bags of whole wheat flour to the shop on Harbor Street. We need them by January 8, before the holiday weekend.\n\nCall Ines if the gate is closed.\n\nHarbor Bakery"
const fields: SourceField[] = [
  { name: "Customer", type: "text", value: "Harbor Bakery", from: "Harbor Bakery" },
  { name: "Item", type: "text", value: "Whole wheat flour", from: "whole wheat flour" },
  { name: "Amount", type: "number", value: "6", from: "six bags" },
  { name: "Due", type: "date", value: "2027-01-08", from: "January 8" },
  { name: "Order number", type: "text" },
]
export default function Demo() {
  return <SourceMap className="max-w-3xl" text={text} fields={fields} />
}
