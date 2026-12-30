import * as React from "react"

import { type OutputField, OutputFields } from "@/components/swank/output-fields"

export default function Demo() {
  const [fields, setFields] = React.useState<OutputField[]>([
    { id: "a", name: "dish", kind: "text", required: true },
    { id: "b", name: "servings", kind: "number", required: true },
    { id: "c", name: "shopping_list", kind: "list", required: false },
  ])
  return <OutputFields className="max-w-xs" fields={fields} onFieldsChange={setFields} />
}
