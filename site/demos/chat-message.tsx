import { ChatMessage } from "@/components/swank/chat-message"

export default function Demo() {
  return (
    <div className="w-full max-w-md space-y-4">
      <ChatMessage from="user">Can you shorten the intro?</ChatMessage>
      <ChatMessage from="assistant" copyText="Done. It is now two sentences."><p>Done. It is now two sentences.</p></ChatMessage>
    </div>
  )
}
