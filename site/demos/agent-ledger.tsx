import { AgentLedger } from "@/components/swank/agent-ledger"

export default function Demo() {
  return (
    <AgentLedger
      className="w-full max-w-md"
      entries={[
        { id: "1", time: "9:02", text: "Created the customer Cedar Works", system: "Customers" },
        { id: "2", time: "9:03", text: "Opened order 4822 for Cedar Works", system: "Orders", needs: ["1"] },
        { id: "3", time: "9:04", text: "Reserved 40 aprons", system: "Stock", needs: ["2"] },
        { id: "4", time: "9:10", text: "Changed the late fee to $5", system: "Settings" },
        { id: "5", time: "9:12", text: "Emailed 41 customers", system: "Mail", final: true },
      ]}
    />
  )
}
