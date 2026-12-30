import { Badge } from "@/components/swank/badge"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge appearance="outline" tone="green">
        Delivered
      </Badge>
      <Badge appearance="outline" tone="blue">
        On its way
      </Badge>
      <Badge appearance="outline" tone="amber">
        In review
      </Badge>
      <Badge appearance="outline" tone="red">
        Returned
      </Badge>
      <Badge appearance="outline">Draft</Badge>
      <Badge appearance="outline" dot={false}>
        6 jobs
      </Badge>
    </div>
  )
}
