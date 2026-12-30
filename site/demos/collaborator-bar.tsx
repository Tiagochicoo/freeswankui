import * as React from "react"
import { Link2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { CollaboratorBar } from "@/components/swank/collaborator-bar"

const people = [
  { id: "mina", name: "Mina Okoye", color: "#7c3aed", detail: "Editing the headline" },
  { id: "ryo", name: "Ryo Tanabe", color: "#0369a1", detail: "Drawing" },
  { id: "leela", name: "Leela Varma", color: "#be123c", detail: "Reading comments" },
  { id: "tom", name: "Tom Reed", color: "#047857", away: true },
  { id: "romy", name: "Romy Keller", color: "#b45309" },
]
export default function Demo() {
  const [following, setFollowing] = React.useState<string | undefined>("mina")
  return (
    <CollaboratorBar people={people} following={following} onFollow={setFollowing} max={3}>
      <SwankButton variant="primary" className="rounded-xl">
        <Link2 />
        Share
      </SwankButton>
    </CollaboratorBar>
  )
}
