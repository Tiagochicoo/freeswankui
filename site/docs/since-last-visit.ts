import type { Doc } from "../doc-types"

export default {
  when: "Use it as a short card at the top of a chat or a home page. For a whole night of work with a chart, use the morning report.",
  usage: `import { SinceLastVisit } from "@/components/swank/since-last-visit"

<SinceLastVisit
  away="3 hours"
  items={[
    { id: "1", kind: "needs", text: "Pick a photo for the newsletter", action: "Choose" },
    { id: "2", kind: "done", text: "Answered 14 messages" },
  ]}
  onAction={(id) => open(id)}
  onDismiss={() => setShown(false)}
/>`,
  api: [
    {
      component: "SinceLastVisit",
      props: [
        { name: "away", type: "string", description: `How long the person was gone, such as "3 hours".` },
        { name: "items", type: "AwayItem[]", description: "What happened. Items are grouped by kind, and a group without items is left out." },
        { name: "onAction", type: "(id: string) => void", description: "Runs with the id when a button is pressed. The item is then crossed out." },
        { name: "onDismiss", type: "() => void", description: "Adds a button to close the card." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "AwayItem",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "text", type: "string", description: "What happened, on one line." },
        { name: "detail", type: "string", description: "A second line with more. Optional." },
        { name: "kind", type: `"needs" | "failed" | "done"`, description: "The group it goes in: needs the person, did not work, or done." },
        { name: "action", type: "string", description: "The words on its button. Without them there is no button. Optional." },
      ],
    },
  ],
} satisfies Doc
