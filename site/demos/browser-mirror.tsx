import { BrowserMirror } from "@/components/swank/browser-mirror"

export default function Demo() {
  return (
    <BrowserMirror
      className="max-w-2xl"
      startAt={1}
      agent="Finch"
      address="cedarmill.example/order"
      title="Order flour"
      fields={["Product", "Amount", "Delivery day"]}
      button="Place order"
      steps={[
        { label: "Choosing the flour", field: 0, type: "Whole wheat, 25 kg" },
        { label: "Filling in the amount", field: 1, type: "6 bags" },
        { label: "Picking a day", field: 2, type: "Thursday, January 8" },
        { label: "Placing the order", field: 3 },
      ]}
    />
  )
}
