import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentVote } from "@/components/swank/agent-vote"

<AgentVote
  question="Which mill should we pick?"
  answers={["Cedar Mill", "River Mill"]}
  round={round}
  voters={[
    { agent: "Finch", votes: ["Cedar Mill"], why: "It delivers every Monday." },
    { agent: "Tally", votes: ["River Mill", "Cedar Mill"], why: "It is the closest one." },
  ]}
/>`,
  api: [
    {
      component: "AgentVote",
      props: [
        { name: "question", type: "string", description: "What the agents vote on." },
        { name: "answers", type: "string[]", description: "The possible answers. Every vote must match one of them." },
        { name: "voters", type: "Voter[]", description: "The agents and how they voted." },
        { name: "round", type: "number", description: "The round to show, starting at 0. Raise it and the lines move to the new votes." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "Voter",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "votes", type: "string[]", description: "Its answer in each round. The last one counts for later rounds, so a steady voter needs only one." },
        { name: "why", type: "string", description: "Its reason, listed when it does not agree with the most votes. Optional." },
      ],
    },
  ],
} satisfies Doc
