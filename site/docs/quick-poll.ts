import type { Doc } from "../doc-types"

export default {
  usage: `import { QuickPoll } from "@/components/swank/quick-poll"

<QuickPoll question={question} options={options} onValueChange={onValueChange} />`,
  api: [
    {
      component: "QuickPoll",
      props: [
        { name: "question", type: "string", description: "Required." },
        { name: "options", type: "PollOption[]", description: "The votes of everyone else. Your own vote is added for you." },
        { name: "value", type: "string", description: "The id you voted for." },
        { name: "onValueChange", type: "(value?: string) => void", description: "Called with the new value." },
        { name: "closed", type: "boolean", description: "Ends the vote, so the result shows and nobody can change it." },
        { name: "ends", type: "string", description: 'When it ends, such as "Ends on Friday".' },
      ],
    },
  ],
} satisfies Doc
