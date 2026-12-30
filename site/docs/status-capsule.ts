import type { Doc } from "../doc-types"

export default {
  usage: `import { StatusCapsule } from "@/components/swank/status-capsule"

<StatusCapsule agent="Baton" steps={steps} at={at} paused={paused} onPausedChange={setPaused} onStop={stop} />`,
  api: [
    {
      component: "StatusCapsule",
      props: [
        { name: "agent", type: "string", description: "Its name, which also draws its face." },
        { name: "steps", type: "{ label: string; icon?: React.ReactNode }[]", description: "Every step of the job. Up to four show at once, around the current one." },
        { name: "at", type: "number", description: "Position of the current step. Pass the number of steps when it is done." },
        { name: "paused", type: "boolean", description: "Stops the motion and the clock, and offers Resume." },
        { name: "onPausedChange", type: "(paused: boolean) => void", description: "Called by Pause and Resume." },
        { name: "onStop", type: "() => void", description: "Called by Stop, which also closes the island." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Starts expanded." },
        { name: "seconds", type: "number", description: "Adds a clock that starts here." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Opens or closes the island." },
    { keys: "Esc", action: "Closes it." },
  ],
} satisfies Doc
