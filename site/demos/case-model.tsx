import * as React from "react"

import { CaseModel } from "@/components/swank/case-model"

export default function Demo() {
  const [added, setAdded] = React.useState(false)
  return (
    <CaseModel
      className="max-w-3xl"
      title="Damaged box, Tom Reed"
      onStart={() => setAdded(true)}
      stages={[
        {
          id: "1",
          title: "Understand",
          reached: true,
          milestone: "Facts are clear",
          tasks: [
            { id: "a", label: "Read the message", who: "Relay", state: "done" },
            { id: "b", label: "Look at the photos", who: "Scout", state: "done" },
          ],
        },
        {
          id: "2",
          title: "Decide",
          milestone: "Offer is approved",
          tasks: [
            { id: "c", label: "Suggest an offer", who: "Ledger", state: "active" },
            { id: "d", label: "Call the customer", who: "Mina Okoye", person: true, state: added ? "active" : "optional" },
            { id: "e", label: "Approve the offer", who: "Mina Okoye", person: true, state: "locked", after: "an offer is ready" },
          ],
        },
        {
          id: "3",
          title: "Fix it",
          milestone: "Tom is happy",
          tasks: [
            { id: "f", label: "Send a new apron", who: "Relay", state: "locked", after: "the offer is approved" },
            { id: "g", label: "Write to the carrier", who: "Quill", state: "locked", after: "photos are attached" },
          ],
        },
      ]}
    />
  )
}
