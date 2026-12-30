import type { Doc } from "../doc-types"

export default {
  usage: `import { MixedTeamChart } from "@/components/swank/mixed-team-chart"

<MixedTeamChart
  members={[
    { id: "1", name: "Carla Pinto", role: "Owner" },
    { id: "2", name: "Mina Okoye", role: "Shop", boss: "1" },
    { id: "3", name: "Baton", role: "Customer mail", boss: "2", agent: true, asks: "may I refund $86?" },
  ]}
  onAnswer={(id) => answer(id)}
/>`,
  api: [
    {
      component: "MixedTeamChart",
      props: [
        { name: "members", type: "OrgMember[]", description: "Everyone, as a flat list. The one without a boss is at the top." },
        { name: "onAnswer", type: "(id: string) => void", description: "Runs with the id of the agent whose question was answered." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "OrgMember",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "name", type: "string", description: "The name of the person or the agent." },
        { name: "role", type: "string", description: "What they look after." },
        { name: "boss", type: "string", description: "Id of whoever they report to. Leave it out for the top. Optional." },
        { name: "agent", type: "boolean", description: "Draws an agent's face instead of initials. Optional." },
        { name: "asks", type: "string", description: "A question for its boss. The line up to them lights up until it is answered. Optional." },
      ],
    },
  ],
} satisfies Doc
