import { CalendarCheck, ClipboardList, Clock, MessageCircle, Send, Sparkles, Split } from "lucide-react"

import { type EditorStep, NodeEditor, type StepKind } from "@/components/swank/blocks/node-editor"

const kinds: StepKind[] = [
  { id: "form", group: "Start", title: "Form sent", detail: "Someone asks for a visit", icon: <ClipboardList />, tone: "blue", start: true },
  { id: "time", group: "Start", title: "On a schedule", detail: "Every morning at 8:00", icon: <Clock />, tone: "blue", start: true },
  { id: "ai", group: "Think", title: "Read the request", detail: "Finds the place and date", icon: <Sparkles />, tone: "violet" },
  {
    id: "split",
    group: "Think",
    title: "Is there a free day?",
    detail: "Checks the calendar",
    icon: <Split />,
    tone: "amber",
    outputs: [
      { id: "yes", label: "Yes", tone: "green" },
      { id: "no", label: "No", tone: "amber" },
    ],
  },
  { id: "book", group: "Act", title: "Book the visit", detail: "Adds it to the calendar", icon: <CalendarCheck />, tone: "green" },
  { id: "mail", group: "Act", title: "Suggest other days", detail: "Sends an email", icon: <Send />, tone: "green" },
  { id: "chat", group: "Act", title: "Tell the team", detail: "Posts in a channel", icon: <MessageCircle />, tone: "green" },
]
const step = (id: string, kind: string, x: number, y: number): EditorStep => {
  const { title, detail } = kinds.find((one) => one.id === kind)!
  return { id, kind, x, y, title, detail }
}
export default function Demo() {
  return (
    <NodeEditor
      label="Garden visits"
      className="h-[440px]"
      kinds={kinds}
      defaultSteps={[
        step("1", "form", 0, 60),
        step("2", "ai", 252, 150),
        step("3", "split", 504, 48),
        step("4", "book", 764, 0),
        step("5", "mail", 764, 142),
      ]}
      defaultLinks={[
        { id: "a", from: "1", to: "2" },
        { id: "b", from: "2", to: "3" },
        { id: "c", from: "3", fromPort: "yes", to: "4" },
        { id: "d", from: "3", fromPort: "no", to: "5" },
      ]}
    />
  )
}
