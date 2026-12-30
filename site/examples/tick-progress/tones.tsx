import { TickProgress } from "@/components/swank/tick-progress"

export default function Example() {
  return (
    <div className="w-full max-w-sm space-y-4">
      <TickProgress value={35} label="Storage" />
      <TickProgress value={100} label="Backup" tone="success" />
      <TickProgress value={78} label="Seats" tone="warning" />
      <TickProgress value={94} label="Requests" tone="danger" />
    </div>
  )
}
