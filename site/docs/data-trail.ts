import type { Doc } from "../doc-types"

export default {
  usage: `import { DataTrail } from "@/components/swank/data-trail"

<DataTrail
  data="Patient phone number"
  links={[
    ["form", "agent"],
    ["agent", "log"],
  ]}
  places={[
    { id: "form", label: "Booking form", kind: "source", column: 0, row: 0, exposed: true },
    { id: "agent", label: "Finch", kind: "step", column: 1, row: 0, exposed: true },
    { id: "log", label: "Debug log", kind: "end", column: 2, row: 0, exposed: true },
  ]}
/>`,
  api: [
    {
      component: "DataTrail",
      props: [
        { name: "data", type: "string", description: "What is followed, such as an email address." },
        { name: "places", type: "TrailPlace[]", description: "Every place the data came to. On phones they turn into a list." },
        { name: "links", type: "[string, string][]", description: "Which place passed it on to which, as pairs of ids." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "TrailPlace",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "The name of the place." },
        { name: "detail", type: "string", description: "A second line with more. Optional." },
        { name: "kind", type: `"source" | "step" | "guard" | "end"`, description: "Where it entered, a step on the way, a guard that cleans it, or where it ends." },
        { name: "column", type: "number", description: "Column in the drawing, starting at 0." },
        { name: "row", type: "number", description: "Row in the drawing, starting at 0." },
        { name: "exposed", type: "boolean", description: "The data arrived here uncleaned. An end that is exposed counts as a leak. Optional." },
      ],
    },
  ],
} satisfies Doc
