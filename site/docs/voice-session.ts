import type { Doc } from "../doc-types"

export default {
  usage: `import { VoiceSession } from "@/components/swank/voice-session"

<VoiceSession agent={agent} lines={lines} />`,
  api: [
    {
      component: "VoiceSession",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "lines", type: "VoiceLine[]", description: "Required." },
        { name: "onEnd", type: "() => void", description: "Milliseconds per word." },
      ],
    },
  ],
} satisfies Doc
