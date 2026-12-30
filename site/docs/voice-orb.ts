import type { Doc } from "../doc-types"

export default {
  usage: `import { VoiceOrb } from "@/components/swank/voice-orb"

<VoiceOrb state="listening" level={volume} />`,
  api: [
    {
      component: "VoiceOrb",
      props: [
        { name: "state", type: "\"idle\" | \"listening\" | \"thinking\" | \"speaking\"", default: "\"idle\"", description: "What the assistant is doing." },
        { name: "level", type: "number", description: "The loudness of the sound, from 0 to 1. Leave it out for a natural movement." },
        { name: "colors", type: "[string, string, string]", default: "[\"#4f46e5\", \"#a855f7\", \"#67e8f9\"]", description: "Three CSS colors." },
        { name: "...props", type: "React.ComponentProps<\"div\">", description: "Everything else a div takes." },
      ],
    },
  ],
} satisfies Doc
