import { ResponseStream } from "@/components/swank/response-stream"

export default function Demo() {
  return (
    <ResponseStream
      className="min-h-44 w-full max-w-lg"
      failAt={26}
      text="The oven order is on its way and should reach the shop on Thursday. The carrier needs someone to sign for it, so I put a note in Marco's calendar for the morning. If nobody can be there, reply here and I will move the delivery to Friday."
    />
  )
}
