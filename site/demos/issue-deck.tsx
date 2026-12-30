import { IssueDeck } from "@/components/swank/issue-deck"

export default function Demo() {
  return (
    <IssueDeck
      className="max-w-sm"
      issues={[
        { id: "1", title: "Checkout adds tax twice for orders from Porto", kind: "Bug", priority: "High", users: 212, agent: "Tally", link: "318" },
        { id: "2", title: "People ask for gift cards in the chat", kind: "Idea", priority: "Medium", users: 64 },
        { id: "3", title: "Should old orders be hidden after a year?", kind: "Question", priority: "Low", users: 8 },
        { id: "4", title: "The map shows the old address", kind: "Bug", priority: "Medium", users: 31 },
      ]}
    />
  )
}
