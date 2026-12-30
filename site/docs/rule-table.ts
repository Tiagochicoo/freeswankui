import type { Doc } from "../doc-types"

export default {
  usage: `import { RuleTable } from "@/components/swank/rule-table"

<RuleTable
  columns={[
    { key: "reason", label: "Reason", options: ["Broken", "Late"] },
    { key: "amount", label: "Amount", options: ["Under $100", "Over $100"] },
  ]}
  rows={[
    { id: "1", when: { reason: "Broken" }, then: "Refund right away", tone: "green" },
    { id: "2", when: {}, then: "Ask the desk", tone: "amber" },
  ]}
  test={test}
  onTestChange={setTest}
  onRowsChange={setRows}
/>`,
  api: [
    {
      component: "RuleTable",
      props: [
        { name: "columns", type: "RuleColumn[]", description: "What the rules look at." },
        { name: "rows", type: "RuleRow[]", description: "The rules. The first one that fits wins, so put the strict ones on top." },
        { name: "test", type: "Record<string, string>", description: "The case to try, one value for each column." },
        { name: "onTestChange", type: "(test: Record<string, string>) => void", description: "Runs when the case is changed." },
        { name: "onRowsChange", type: "(rows: RuleRow[]) => void", description: "Makes the rules editable. Runs with the new rows." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "RuleColumn",
      props: [
        { name: "key", type: "string", description: "Used in when and in test." },
        { name: "label", type: "string", description: "The heading." },
        { name: "options", type: "string[]", description: "The values it can have." },
      ],
    },
    {
      component: "RuleRow",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "when", type: "Record<string, string | undefined>", description: "The values that must match. A column that is left out matches anything." },
        { name: "then", type: "string", description: "What the agent does." },
        { name: "tone", type: "Tone", description: "The color of the result." },
      ],
    },
  ],
} satisfies Doc
