import { Compass, ThumbsDown, ThumbsUp } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { ChatMessage } from "@/components/swank/chat-message"

const answer = "Done. The intro is now two sentences, and it opens with the result instead of the background."

export default function Demo() {
  return (
    <div className="w-full max-w-md space-y-6">
      <ChatMessage from="user">Can you shorten the intro?</ChatMessage>
      <ChatMessage
        from="assistant"
        name="Editor"
        avatar={<span className="flex size-6 items-center justify-center rounded-lg bg-indigo-600 text-white"><Compass className="size-3.5" /></span>}
        copyText={answer}
        actions={
          <>
            <SwankButton variant="ghost" size="icon-sm" aria-label="Good answer"><ThumbsUp /></SwankButton>
            <SwankButton variant="ghost" size="icon-sm" aria-label="Bad answer"><ThumbsDown /></SwankButton>
          </>
        }
      >
        <p>{answer}</p>
      </ChatMessage>
    </div>
  )
}
