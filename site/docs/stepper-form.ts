import type { Doc } from "../doc-types"

export default {
  usage: `import { StepperForm } from "@/components/swank/stepper-form"

<StepperForm
  label="Set up your workspace"
  onFinish={create}
  steps={[
    { title: "Name it", content: <TextField label="Name" value={name} onValueChange={setName} />, validate: () => (name ? undefined : "Enter a name.") },
    { title: "Invite people", content: <TagInput label="Email" value={mails} onValueChange={setMails} /> },
  ]}
/>`,
  api: [
    {
      component: "StepperForm",
      props: [
        { name: "label", type: "string", description: "Names the form for screen readers." },
        { name: "steps", type: "{ title: string; description?: string; content: React.ReactNode; validate?: () => string | undefined }[]", description: "The steps in order. Return a message from validate to stay on the step." },
        { name: "onFinish", type: "() => void", description: "Called after the last step." },
        { name: "done", type: "React.ReactNode", description: "Shown at the end, under a check." },
        { name: "finishLabel", type: "string", default: `"Finish"`, description: "The text of the last button." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Goes to the next step. Focus moves to its first field." },
  ],
} satisfies Doc
