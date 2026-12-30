import { VoiceSession } from "@/components/swank/voice-session"

export default function Demo() {
  return (
    <VoiceSession
      className="max-w-sm"
      agent="Baton"
      lines={[
        { from: "you", text: "Hi, I'd like to know when my order gets here." },
        { from: "agent", delay: 620, text: "Of course. It left Porto this morning and should be with you on Thursday." },
        { from: "you", text: "Can it come after four? I'm at work before that." },
        { from: "agent", delay: 910, text: "Yes. I moved it to the evening slot, between five and eight." },
      ]}
    />
  )
}
