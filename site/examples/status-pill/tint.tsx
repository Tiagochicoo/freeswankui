import { StatusPill } from "@/components/swank/status-pill"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <StatusPill tone="success" appearance="tint">Paid</StatusPill>
      <StatusPill tone="warning" appearance="tint">Due soon</StatusPill>
      <StatusPill tone="danger" appearance="tint">Overdue</StatusPill>
      <StatusPill tone="info" appearance="tint">Sent</StatusPill>
      <StatusPill tone="purple" appearance="tint">Beta</StatusPill>
      <StatusPill appearance="tint">Draft</StatusPill>
    </div>
  )
}
