import type { Doc } from "../doc-types"

export default {
  usage: `import { RunJournal } from "@/components/swank/run-journal"

<RunJournal
  entries={[
    { id: "1", agent: "Baton", text: "picked up 14 messages", time: "9:02" },
    { id: "2", agent: "Finch", text: "looked up 6 orders", time: "9:03", lane: 1, tone: "violet", parents: ["1"] },
    { id: "3", agent: "Baton", text: "wants to send a new apron", time: "9:07", parents: ["1", "2"], question: { yes: "Send it", no: "Not now" } },
  ]}
  onAnswer={(id, yes) => answer(id, yes)}
/>`,
  api: [
    {
      component: "RunJournal",
      props: [
        { name: "entries", type: "ActivityEntry[]", description: "What happened, oldest first. Each entry also takes an id, lane, tone and parents, which draw the lines on the left: a helper goes on lane 1 or higher and names the entry it came from." },
        { name: "onAnswer", type: "(id: string, yes: boolean) => void", description: "Runs with the id and the answer. The answer stays in the entry in place of the buttons." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "ActivityEntry",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "text", type: "React.ReactNode", description: "What it did, written to follow the name." },
        { name: "time", type: "string", description: "When it happened." },
        { name: "question", type: "{ yes: string; no: string }", description: "The words on the two buttons, when the entry asks something. Optional." },
      ],
    },
  ],
} satisfies Doc
