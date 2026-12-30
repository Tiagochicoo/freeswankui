import type { Doc } from "../doc-types"

export default {
  usage: `import { MedicationRound } from "@/components/swank/medication-round"

<MedicationRound label={label} medicines={medicines} entries={entries} onEntriesChange={onEntriesChange} now={now} by={by} />`,
  api: [
    {
      component: "MedicationRound",
      props: [
        { name: "label", type: "string", description: "The accessible name of the grid." },
        { name: "medicines", type: "Medicine[]", description: "The rows, with their planned times." },
        { name: "entries", type: "DoseEntry[]", description: "What was recorded today." },
        { name: "onEntriesChange", type: "(entries: DoseEntry[]) => void", description: "Called when a dose is recorded or taken back." },
        { name: "now", type: "number", description: "The current time in minutes after midnight." },
        { name: "by", type: "string", description: "The person who records, stored with each entry." },
        { name: "grace", type: "number", default: "60", description: "Minutes before a planned dose counts as late." },
      ],
    },
  ],
} satisfies Doc
