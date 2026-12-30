import type { Doc } from "../doc-types"

export default {
  usage: `import { ElapsedTime } from "@/components/swank/elapsed-time"

<ElapsedTime running={running} from={52} />`,
  api: [
    {
      component: "ElapsedTime",
      props: [
        { name: "running", type: "boolean", default: "true", description: "Set to false to pause. It keeps the count and goes on from there." },
        { name: "from", type: "number", default: "0", description: "Seconds already on the clock." },
        { name: "format", type: "(seconds: number) => string", default: "clock", description: "Turns the seconds into text." },
        { name: "...props", type: `React.ComponentProps<"span">`, description: "Everything a span takes." },
      ],
    },
    {
      component: "Helpers",
      props: [
        { name: "clock(seconds)", type: "string", description: "75 becomes 1:15 and 8.4 becomes 8s." },
        { name: "useSeconds(running, from)", type: "number", description: "The count behind ElapsedTime. It stays right when the tab sleeps." },
        { name: "useSteps(count, ms, playing, from)", type: "[number, (step?: number) => void]", description: "Moves up one step every ms, and a function to start again." },
      ],
    },
  ],
} satisfies Doc
