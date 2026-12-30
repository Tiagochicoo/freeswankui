import type { Doc } from "../doc-types"

export default {
  usage: `import { WaitlistSection } from "@/components/swank/blocks/waitlist-section"

<WaitlistSection title={title} text={text} waiting={waiting} onJoin={onJoin} product={product} />`,
  api: [
    {
      component: "WaitlistSection",
      props: [
        { name: "label", type: "string", description: "A short line over the title, such as the opening date." },
        { name: "title", type: "string", description: "The heading." },
        { name: "text", type: "string", description: "Required." },
        { name: "waiting", type: "number", description: "How many people are waiting." },
        { name: "names", type: "string[]", description: "Names for the small portraits." },
        {
          name: "onJoin",
          type: "(email: string) => Promise<WaitlistPlace>",
          description: "Saves the email and returns their place. Throw an Error to show its message.",
        },
        { name: "rewards", type: "{ friends: number; label: string }[]", description: "What friends unlock, fewest first." },
        { name: "product", type: "string", description: "The name on the ticket." },
      ],
    },
  ],
} satisfies Doc
