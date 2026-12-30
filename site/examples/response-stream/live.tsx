import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { StreamedText, useSmoothStream } from "@/components/swank/response-stream"

const answer =
  "Yes, there is room. The long table is free on Friday from seven, and it seats fourteen. I can hold it until tomorrow at noon. Do you want me to ask the kitchen about a set menu?"

export default function Example() {
  const [received, setReceived] = React.useState("")
  const done = received.length >= answer.length
  // Stands in for a network stream: pieces of uneven size, at uneven times.
  React.useEffect(() => {
    if (done) return
    const timer = setTimeout(() => setReceived(answer.slice(0, received.length + 3 + ((received.length * 7) % 38))), 120 + ((received.length * 13) % 420))
    return () => clearTimeout(timer)
  }, [received, done])
  const text = useSmoothStream(received, done)
  return (
    <div className="min-h-36 w-full max-w-md text-sm">
      <StreamedText text={text} caret={text.length < answer.length} />
      {text === answer && (
        <SwankButton size="sm" className="mt-3" onClick={() => setReceived("")}>
          Play again
        </SwankButton>
      )}
    </div>
  )
}
