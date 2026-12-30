import { DataTrail } from "@/components/swank/data-trail"

export default function Demo() {
  return (
    <DataTrail
      className="max-w-4xl"
      data="Patient phone number"
      links={[
        ["form", "agent"],
        ["agent", "mask"],
        ["agent", "log"],
        ["mask", "model"],
        ["mask", "report"],
        ["log", "disk"],
      ]}
      places={[
        { id: "form", label: "Booking form", detail: "Entered at 9:14", kind: "source", column: 0, row: 1, exposed: true },
        { id: "agent", label: "Finch", detail: "Reads the form", kind: "step", column: 1, row: 1, exposed: true },
        { id: "mask", label: "Number masking", detail: "Keeps two digits", kind: "guard", column: 2, row: 0 },
        { id: "log", label: "Debug log", detail: "Writes every input", kind: "step", column: 2, row: 2, exposed: true },
        { id: "model", label: "Language model", detail: "Outside service", kind: "end", column: 3, row: 0 },
        { id: "report", label: "Daily report", detail: "Sent to the clinic", kind: "end", column: 3, row: 1 },
        { id: "disk", label: "Shared disk", detail: "Open to 14 people", kind: "end", column: 3, row: 2, exposed: true },
      ]}
    />
  )
}
