import type { Doc } from "../doc-types"

export default {
  usage: `import { UptimeGroup } from "@/components/swank/uptime-group"

<UptimeGroup
  slotLabel={(i) => \`\${23 - i}h ago\`}
  agents={[
    { name: "Finch", response: "1.2s", slots: finchHours },
    { name: "Baton", response: "0.8s", slots: batonHours },
  ]}
/>`,
  api: [
    {
      component: "UptimeGroup",
      props: [
        { name: "agents", type: "HealthAgent[]", description: "The agents to watch. Give them all the same number of slots." },
        { name: "slotLabel", type: "(slot: number) => string", default: "(i) => `Hour ${i + 1}`", description: "Names a slot when it is pointed at. The first slot is 0 and the oldest." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Starts with one strip per agent. Otherwise one strip shows the average." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "HealthAgent",
      props: [
        { name: "name", type: "string", description: "The agent's name, which also draws its face." },
        { name: "slots", type: "number[]", description: "Share of runs that worked in each slot, 0 to 100, oldest first." },
        { name: "response", type: "string", description: `How fast it answers, such as "1.2s".` },
      ],
    },
  ],
} satisfies Doc
