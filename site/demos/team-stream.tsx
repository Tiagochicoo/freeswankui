import { TeamStream } from "@/components/swank/team-stream"

export default function Demo() {
  return (
    <TeamStream
      className="w-full max-w-md"
      events={[
        { id: "1", who: "Leila Brandt", time: "10:04", text: "asked for a shorter exhibition text" },
        {
          id: "2",
          who: "Quill",
          agent: true,
          time: "10:06",
          text: "cut it to 90 words",
          quote: "Forty kites, each sewn by hand, hang where the looms once stood.",
        },
        { id: "3", who: "Quill", agent: true, time: "10:07", text: "passed the wall label on", to: "Relay" },
        { id: "4", who: "Relay", agent: true, time: "10:15", text: "booked the sign maker for Tuesday" },
        { id: "5", who: "Jonas Weil", time: "10:21", text: "approved the proof" },
      ]}
    />
  )
}
