import * as React from "react"

import { CommentThread, type ThreadComment } from "@/components/swank/comment-thread"

export default function Demo() {
  const [comments, setComments] = React.useState<ThreadComment[]>([
    { id: "1", author: "Mina Okoye", time: "10:12", body: "@Finch can you check why the welcome email looks broken on phones?" },
    {
      id: "2",
      author: "Finch",
      agent: true,
      time: "10:14",
      body: "Fixed. The header image had a fixed width, so it pushed the text off the screen. @Mina it is live now.",
      details: {
        label: "2 files changed",
        content: (
          <>
            <p>emails/welcome.tsx</p>
            <p>emails/header.tsx</p>
          </>
        ),
      },
    },
  ])
  return (
    <CommentThread
      className="max-w-md"
      people={["Mina Okoye", "Finch", "Tom Reed", "Julia Stone", "Nib"]}
      comments={comments}
      onReply={(body) => setComments([...comments, { id: String(comments.length + 1), author: "Mina Okoye", time: "now", body }])}
    />
  )
}
