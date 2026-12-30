import type { Doc } from "../doc-types"

export default {
  usage: `import { VoiceSession } from "@/components/swank/voice-session"

<VoiceSession agent="Baton" lines={transcript} talking={speaker} onMute={setMuted} onEnd={hangUp} />`,
  api: [
    {
      component: "VoiceSession",
      props: [
        { name: "agent", type: "string", description: "The name of the agent." },
        { name: "lines", type: "VoiceLine[]", description: "The transcript. An agent line can carry the delay before it, in milliseconds." },
        { name: "talking", type: `"you" | "agent" | "none"`, description: "Who is talking. Pass it for a real call, and every line shows in full. The call plays by itself when left out." },
        { name: "target", type: "number", default: "800", description: "The highest reply delay that still feels natural, in milliseconds." },
        { name: "speed", type: "number", default: "170", description: "Milliseconds per word when it plays by itself." },
        { name: "onMute", type: "(muted: boolean) => void", description: "Runs when the microphone is turned off or on." },
        { name: "onEnd", type: "() => void", description: "Runs when the call ends." },
        { name: "...props", type: `React.ComponentProps<"section">`, description: "Everything a section takes." },
      ],
    },
  ],
} satisfies Doc
