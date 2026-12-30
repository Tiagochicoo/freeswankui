import { CloudOff, KeyRound, TriangleAlert } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { NoticeBar } from "@/components/swank/notice-bar"

export default function Example() {
  return (
    <div className="w-full max-w-lg space-y-2">
      <NoticeBar tone="amber" icon={<TriangleAlert />} action={<SwankButton size="sm">Update card</SwankButton>}>
        <strong>Your card runs out on January 31.</strong>
      </NoticeBar>
      <NoticeBar tone="red" icon={<CloudOff />} action={{ label: "Try again", onClick: () => {} }}>
        <strong>The last backup didn’t finish.</strong>
      </NoticeBar>
      <NoticeBar tone="green" icon={<KeyRound />} onClose={() => {}}>
        <strong>Two-step sign-in is on</strong> for all 14 people.
      </NoticeBar>
    </div>
  )
}
