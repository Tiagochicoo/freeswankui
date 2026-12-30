import * as React from "react"

import { MemberRoster, type RosterMember } from "@/components/swank/blocks/member-roster"

export default function Demo() {
  const [members, setMembers] = React.useState<RosterMember[]>([
    { email: "mina@tideline.example", name: "Mina Okoye", role: "Owner", seen: "Here now" },
    { email: "idris@tideline.example", name: "Idris Kaplan", role: "Editor", seen: "An hour ago" },
    { email: "julia@tideline.example", name: "Julia Stone", role: "Editor", seen: "Yesterday" },
    { email: "ryo@tideline.example", name: "Ryo Tanabe", role: "Reader", seen: "9 May" },
    { email: "britt@tideline.example", role: "Reader", pending: true },
  ])
  return <MemberRoster members={members} onMembersChange={setMembers} roles={["Owner", "Editor", "Reader"]} seats={8} />
}
