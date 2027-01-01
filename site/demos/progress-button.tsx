import { Download, Send } from "lucide-react"

import { ProgressButton } from "@/components/swank/progress-button"

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ProgressButton
        icon={<Download />}
        busyLabel="Saving"
        doneLabel="Saved"
        onRun={async (report) => {
          for (let i = 0; i <= 20; i++) {
            report(i / 20)
            await wait(90)
          }
        }}
      >
        Save the album
      </ProgressButton>
      <ProgressButton
        icon={<Send />}
        busyLabel="Sending"
        failedLabel="Send again"
        onRun={async () => {
          await wait(1100)
          throw new Error("No connection")
        }}
      >
        Send the invite
      </ProgressButton>
    </div>
  )
}
