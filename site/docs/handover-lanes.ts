import type { Doc } from "../doc-types"

export default {
  usage: `import { HandoverLanes } from "@/components/swank/handover-lanes"

<HandoverLanes
  owners={[{ name: "Baton" }, { name: "Mina Okoye", person: true }]}
  spans={[
    { id: "1", owner: "Baton", start: 0, end: 14, note: "took the call" },
    { id: "2", owner: "Mina Okoye", start: 35, end: 49, note: "confirmed the photo" },
  ]}
  formatTime={(minutes) => \`\${minutes} min\`}
/>`,
  api: [
    {
      component: "HandoverLanes",
      props: [
        { name: "owners", type: "{ name: string; person?: boolean }[]", description: "Everyone who had the job, one lane each. person draws initials instead of an agent's face." },
        { name: "spans", type: "HoldSpan[]", description: "Who had it and when, in order of time. The gaps between them are counted as idle." },
        { name: "formatTime", type: "(value: number) => string", default: "(value) => String(value)", description: "Turns a time into text." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "HoldSpan",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "owner", type: "string", description: "The name of the owner." },
        { name: "start", type: "number", description: "When it was taken over." },
        { name: "end", type: "number", description: "When it was let go." },
        { name: "note", type: "string", description: "What was done in that time." },
      ],
    },
  ],
} satisfies Doc
