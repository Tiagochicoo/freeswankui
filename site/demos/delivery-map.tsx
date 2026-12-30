import { DeliveryMap } from "@/components/swank/delivery-map"

export default function Demo() {
  return (
    <DeliveryMap
      className="max-w-4xl"
      agents={[{ name: "Finch", working: true }, { name: "Nib", working: true }, { name: "Tally" }, { name: "Baton", working: true }]}
      projects={[
        {
          id: "a",
          name: "Spring menu",
          results: [
            { id: "r1", label: "12 dishes written" },
            { id: "r2", label: "Send to the printer", asks: true },
          ],
        },
        { id: "b", name: "New supplier", results: [{ id: "r3", label: "9 mills compared" }] },
        { id: "c", name: "December books", results: [{ id: "r4", label: "File the report", asks: true }] },
      ]}
      links={[
        { agent: "Finch", project: "b" },
        { agent: "Finch", project: "a" },
        { agent: "Nib", project: "a" },
        { agent: "Tally", project: "b" },
        { agent: "Tally", project: "c" },
        { agent: "Baton", project: "c" },
      ]}
    />
  )
}
