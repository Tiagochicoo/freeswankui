import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { ConfirmDialog, Dialog } from "@/components/swank/dialog"
import { TextField } from "@/components/swank/text-field"

export default function Demo() {
  const [invite, setInvite] = React.useState(false)
  const [remove, setRemove] = React.useState(false)
  const [mail, setMail] = React.useState("")
  return (
    <div className="flex gap-2">
      <SwankButton variant="primary" onClick={() => setInvite(true)}>
        Invite people
      </SwankButton>
      <SwankButton onClick={() => setRemove(true)}>Delete project</SwankButton>
      <Dialog
        open={invite}
        onOpenChange={setInvite}
        title="Invite people"
        description="We will email each person an invitation."
        footer={
          <SwankButton variant="primary" onClick={() => setInvite(false)}>
            Send invite
          </SwankButton>
        }
      >
        <TextField label="Email" type="email" value={mail} onValueChange={setMail} placeholder="name@company.com" />
      </Dialog>
      <ConfirmDialog
        open={remove}
        onOpenChange={setRemove}
        title="Delete this project?"
        description="Its files and history are removed for everyone. You can't undo this."
        confirmLabel="Delete project"
        onConfirm={() => {}}
      />
    </div>
  )
}
