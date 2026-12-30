import type { Doc } from "../doc-types"

export default {
  usage: `import { AIAnswer } from "@/components/swank/sourced-answer"

<AIAnswer question={question} text="It needs hours to fill with gas. [1]" sources={sources} onAsk={ask} />`,
  api: [
    {
      component: "AIAnswer",
      props: [
        { name: "text", type: "string", description: "The answer. [1], [2] and so on point at a source." },
        { name: "sources", type: "AnswerSource[]", description: "Each has a title, a site, an excerpt for the hover card, and can have an href." },
        { name: "question", type: "string", description: "A heading above the answer." },
        { name: "followUps", type: "string[]", description: "Questions to offer at the end." },
        { name: "onAsk", type: "(question: string) => void", description: "Runs when a follow-up question is picked." },
        { name: "onRegenerate", type: "() => void", description: "Runs when the write again button is pressed. Without it the answer plays again." },
        { name: "loading", type: "boolean", default: "false", description: "The answer is still arriving. Pass the text so far." },
        { name: "instant", type: "boolean", default: "false", description: "Shows the answer at once." },
        { name: "...props", type: `React.ComponentProps<"article">`, description: "Everything an article takes." },
      ],
    },
  ],
} satisfies Doc
