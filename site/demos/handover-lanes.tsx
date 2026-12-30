import { HandoverLanes } from "@/components/swank/handover-lanes"

export default function Demo() {
  return (
    <HandoverLanes
      className="max-w-3xl"
      formatTime={(value) => `${Math.floor(value / 60)}:${String(Math.round(value % 60)).padStart(2, "0")}`}
      owners={[{ name: "Baton" }, { name: "Finch" }, { name: "Hanna Lindqvist", person: true }, { name: "Nib" }]}
      spans={[
        { id: "1", owner: "Baton", start: 480, end: 494, note: "took the call about a lost cello" },
        { id: "2", owner: "Finch", start: 496, end: 531, note: "searched three train depots" },
        { id: "3", owner: "Hanna Lindqvist", start: 552, end: 566, note: "confirmed the photo is a match" },
        { id: "4", owner: "Baton", start: 567, end: 585, note: "arranged the pickup" },
        { id: "5", owner: "Nib", start: 588, end: 600, note: "wrote the closing note" },
      ]}
    />
  )
}
