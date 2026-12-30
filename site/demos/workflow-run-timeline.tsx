import * as React from "react"

import { WorkflowRunTimeline } from "@/components/swank/workflow-run-timeline"

export default function Demo() {
  const [ok, setOk] = React.useState(false)
  return (
    <WorkflowRunTimeline
      className="max-w-3xl"
      start={0}
      end={60}
      now={44}
      formatTick={(value) => `${9 + Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`}
      onApprove={() => setOk(true)}
      runs={[
        {
          id: "1",
          name: "Run 218",
          phases: [
            { label: "Collect", start: 2, end: 9 },
            { label: "Check", start: 9, end: 18 },
            { label: "Send", start: 18, end: 22 },
          ],
        },
        {
          id: "2",
          name: "Run 219",
          phases: [
            { label: "Collect", start: 12, end: 20 },
            { label: "Check", start: 20, end: 27, state: "failed" },
          ],
        },
        {
          id: "3",
          name: "Run 220",
          phases: [
            { label: "Collect", start: 22, end: 30 },
            { label: "Check", start: 30, end: 38 },
            { label: "Approve", start: 38, end: ok ? 44 : 54, state: ok ? "done" : "waiting" },
          ],
        },
        {
          id: "4",
          name: "Run 221",
          phases: [
            { label: "Collect", start: 32, end: 41 },
            { label: "Check", start: 41, end: 44, state: "running" },
          ],
        },
      ]}
    />
  )
}
