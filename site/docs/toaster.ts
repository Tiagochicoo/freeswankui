import type { Doc } from "../doc-types"

export default {
  usage: `import { toast, Toaster } from "@/components/swank/toaster"

// Once, near the root of your app
<Toaster />

// From anywhere
toast("Project archived", { action: { label: "Undo", onClick: restore } })
toast.promise(send(), { loading: "Sending", success: "Sent", error: "Not sent" })`,
  api: [
    {
      component: "toast(title, options)",
      props: [
        { name: "description", type: "string", description: "A second line." },
        { name: "tone", type: `"plain" | "success" | "error" | "loading"`, default: `"plain"`, description: "The icon in front. An error is read out at once." },
        { name: "action", type: "{ label: string; onClick: () => void }", description: "A button in the message." },
        { name: "duration", type: "number", default: "4000", description: "Milliseconds before it leaves. A loading message stays." },
        { name: "id", type: "number", description: "Pass the id of an earlier message to replace it." },
      ],
    },
    {
      component: "toast.promise(promise, text)",
      props: [
        { name: "text", type: "{ loading: string; success: string; error: string }", description: "Follows the promise with one message that changes." },
      ],
    },
    {
      component: "toast.dismiss(id)",
      props: [
        { name: "id", type: "number", description: "The id that toast returned." },
      ],
    },
    {
      component: "Toaster",
      props: [
        { name: "className", type: "string", description: "Extra classes, such as another corner." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Opens the stack and stops the clock while focus is inside." },
  ],
} satisfies Doc
