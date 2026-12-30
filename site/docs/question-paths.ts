import type { Doc } from "../doc-types"

export default {
  usage: `import { QuestionPaths } from "@/components/swank/question-paths"

<QuestionPaths
  tree={{
    id: "a",
    ask: "Is the boiler still running?",
    answers: [
      { label: "Yes", next: { id: "r1", result: "Book a visit", tone: "amber" } },
      { label: "No", next: { id: "r2", result: "Send help today", tone: "red" } },
    ],
  }}
  route={{ a: 0 }}
  onRouteChange={setRoute}
/>`,
  api: [
    {
      component: "QuestionPaths",
      props: [
        { name: "tree", type: "TreeQuestion", description: "The first question. Every answer leads to another question or to a result." },
        { name: "route", type: "Record<string, number>", description: "The answer taken for each question: its id, and the position of the answer starting at 0." },
        { name: "onRouteChange", type: "(route: Record<string, number>) => void", description: "Runs with the new route when a question is answered differently." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "TreeQuestion",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "ask", type: "string", description: "The question." },
        { name: "answers", type: "{ label: string; next: TreeQuestion | TreeResult }[]", description: "Two or more ways on." },
      ],
    },
    {
      component: "TreeResult",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "result", type: "string", description: "What to do in this case." },
        { name: "tone", type: "Tone", description: "Its color." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Changes the answer of the question in focus." },
  ],
} satisfies Doc
