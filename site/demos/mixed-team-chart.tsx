import { MixedTeamChart } from "@/components/swank/mixed-team-chart"

export default function Demo() {
  return (
    <MixedTeamChart
      className="max-w-4xl"
      members={[
        { id: "1", name: "Carla Pinto", role: "Owner" },
        { id: "2", name: "Mina Okoye", role: "Shop", boss: "1" },
        { id: "3", name: "Idris Kaplan", role: "Money", boss: "1" },
        { id: "4", name: "Baton", role: "Customer mail", boss: "2", agent: true, asks: "may I refund $86?" },
        { id: "5", name: "Nib", role: "Posts and menus", boss: "2", agent: true },
        { id: "6", name: "Tally", role: "Invoices", boss: "3", agent: true },
        { id: "7", name: "Penny", role: "Reports", boss: "3", agent: true },
      ]}
    />
  )
}
