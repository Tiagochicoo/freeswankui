import type { Doc } from "../doc-types"

export default {
  usage: `import { PianoRoll } from "@/components/swank/piano-roll"

<PianoRoll value={value} onValueChange={onValueChange} value={value} />`,
  api: [
    {
      component: "PianoRoll",
      props: [
        { name: "value", type: "RollNote[]", description: "The notes, in any order." },
        { name: "onValueChange", type: "(  /** The notes, in any order. */", description: "Called with the new value." },
        { name: "value", type: "RollNote[]", description: "The current value." },
        { name: "bars", type: "number", default: "2", description: "Length of the tune, in bars of four beats." },
        { name: "low", type: "number", default: "60", description: "The lowest key, as a MIDI number." },
        { name: "high", type: "number", default: "79", description: "The highest key, as a MIDI number." },
        { name: "tempo", type: "number", default: "100", description: "Beats per minute at the start." },
      ],
    },
  ],
} satisfies Doc
