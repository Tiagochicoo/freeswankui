import type { Doc } from "../doc-types"

export default {
  usage: `import { Dialog } from "@/components/swank/dialog"

<Dialog
  open={open}
  onOpenChange={setOpen}
  title="Invite people"
  footer={<SwankButton variant="primary">Send invite</SwankButton>}
>
  <TextField label="Email" value={mail} onValueChange={setMail} />
</Dialog>`,
  api: [
    {
      component: "Dialog",
      props: [
        { name: "open", type: "boolean", description: "Shows or hides it." },
        { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when someone closes it." },
        { name: "title", type: "string", description: "The heading. It also names the dialog." },
        { name: "description", type: "string", description: "A line under the heading." },
        { name: "footer", type: "React.ReactNode", description: "Buttons along the bottom. On a phone they share the full width." },
        { name: "children", type: "React.ReactNode", description: "The content. It scrolls when it is long, and its first field gets focus." },
        { name: "className", type: "string", description: "Extra classes, such as a wider max-w." },
      ],
    },
    {
      component: "ConfirmDialog",
      props: [
        { name: "confirmLabel", type: "string", description: "The text of the main button." },
        { name: "onConfirm", type: "() => unknown", description: "Runs on confirm. Return a promise to keep the dialog open with a spinner until it settles." },
        { name: "danger", type: "boolean", default: "true", description: "Makes the main button red." },
        { name: "...props", type: "Dialog", description: "Everything else a Dialog takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Escape", action: "Closes the dialog and goes back to what opened it." },
    { keys: "Tab", action: "Moves through the dialog without leaving it." },
  ],
} satisfies Doc
