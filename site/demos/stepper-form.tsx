import * as React from "react"


import { Checkbox } from "@/components/swank/checkbox"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { StepperForm } from "@/components/swank/stepper-form"
import { TextField } from "@/components/swank/text-field"

export default function Demo() {
  const [name, setName] = React.useState("Tall Pine Studio")
  const [size, setSize] = React.useState("2 to 10")
  const [mail, setMail] = React.useState(true)
  return (
    <StepperForm
      className="max-w-sm"
      label="Set up your workspace"
      finishLabel="Create workspace"
      onFinish={() => {}}
      done={
        <>
          <p className="text-[15px] font-semibold">{name} is ready</p>
          <p className="text-muted-foreground">You can invite people from Settings.</p>
        </>
      }
      steps={[
        {
          title: "Name your workspace",
          description: "Use your company or team name.",
          content: <TextField label="Name" value={name} onValueChange={setName} />,
          validate: () => (name.trim() ? undefined : "Enter a name to continue."),
        },
        {
          title: "How big is your team?",
          content: <SegmentedControl label="Team size" options={["Just me", "2 to 10", "11 or more"]} value={size} onValueChange={setSize} />,
        },
        {
          title: "Stay in the loop",
          content: <Checkbox card label="Send me product news" description="About one email a month." checked={mail} onCheckedChange={setMail} />,
        },
      ]}
    />
  )
}
