import type { Doc } from "../doc-types"

export default {
  usage: `import { NotificationStack } from "@/components/swank/notification-stack"

const [notices, setNotices] = useState([
  { id: "1", title: "Backup finished", body: "All 214 files are saved.", time: "now", action: "View backup" },
  { id: "2", title: "New sign-in", body: "From a laptop in Ghent.", time: "5m" },
])

<NotificationStack
  notices={notices}
  onDismiss={(id) => setNotices((all) => all.filter((notice) => notice.id !== id))}
  onAction={(notice) => open(notice.id)}
  onClear={() => setNotices([])}
/>`,
  api: [
    {
      component: "NotificationStack",
      props: [
        { name: "notices", type: "Notice[]", description: "Newest first. Each has an id, a title and a body, and may have a time, an icon and an action label." },
        { name: "onDismiss", type: "(id: string) => void", description: "Called when someone closes a notice. Remove it from the list here." },
        { name: "onAction", type: "(notice: Notice) => void", description: "Called when the action button of a notice is pressed." },
        { name: "onClear", type: "() => void", description: "Adds a button that clears everything while the stack is open." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Starts spread out." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
