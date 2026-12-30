import { RequestSorter } from "@/components/swank/request-sorter"
import { useSteps } from "@/components/swank/elapsed-time"

const asks: [string, number[]][] = [
  ["Where is my order?", [0.94, 0.12, 0.08]],
  ["I was charged twice", [0.21, 0.91, 0.05]],
  ["Can you change your logo?", [0.18, 0.09, 0.41]],
  ["Write a post about rye bread", [0.04, 0.02, 0.96]],
]
export default function Demo() {
  const [tick] = useSteps(100000, 2600)
  const [text, sure] = asks[tick % 4]
  return (
    <RequestSorter
      className="max-w-3xl"
      request={text}
      targets={[
        { id: "1", name: "Finch", job: "Orders and parcels", sure: sure[0] },
        { id: "2", name: "Penny", job: "Payments", sure: sure[1] },
        { id: "3", name: "Nib", job: "Posts and menus", sure: sure[2] },
        { id: "4", name: "Mina Okoye", job: "Anything unclear", sure: 0, person: true },
      ]}
    />
  )
}
