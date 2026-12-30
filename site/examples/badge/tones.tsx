import { Badge } from "@/components/swank/badge"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge tone="green">Paid</Badge>
      <Badge tone="amber">Due soon</Badge>
      <Badge tone="red">Overdue</Badge>
      <Badge tone="blue">Sent</Badge>
      <Badge tone="violet">Beta</Badge>
      <Badge>Draft</Badge>
    </div>
  )
}
