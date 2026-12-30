import { PhoneFrame } from "@/components/swank/phone-frame"

const messages = [{ from: "Carla", text: "The keys are under the pot" }, { from: "Tom", text: "Train is ten minutes late" }, { from: "Aiko", text: "Sent you the drawings" }, { from: "Sam", text: "Lunch on Thursday?" }]

export default function Demo() {
  return (
    <PhoneFrame turn={-22} className="w-44">
      <div className="px-4 pt-10">
        <h2 className="mb-3 text-lg font-semibold tracking-tight">Messages</h2>
        <ul className="space-y-3">
          {messages.map((message) => (
            <li key={message.from} className="flex gap-2">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-[11px] font-medium text-white">{message.from[0]}</span>
              <span className="min-w-0 text-[11px] leading-4"><b className="font-medium">{message.from}</b><span className="block truncate text-muted-foreground">{message.text}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </PhoneFrame>
  )
}
