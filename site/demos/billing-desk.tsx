import { BillingDesk } from "@/components/swank/blocks/billing-desk"

export default function Demo() {
  return (
    <BillingDesk
      plan={{ name: "Workshop", price: 48, every: "a month", renews: "1 June" }}
      card={{ brand: "Meridia", last: "4417", expires: "09/28", holder: "Leela Varma" }}
      usage={[
        { label: "Prints", used: 412, limit: 1000 },
        { label: "Storage", used: 41, limit: 50, unit: "GB" },
        { label: "People", used: 6, limit: 10 },
      ]}
      onPay={() => new Promise((done) => setTimeout(done, 900))}
      invoices={[
        { id: "W-0218", date: "1 May", year: 2026, amount: 48, state: "Due" },
        { id: "W-0197", date: "1 April", year: 2026, amount: 48, state: "Paid" },
        { id: "W-0180", date: "1 March", year: 2026, amount: 63, state: "Paid" },
        { id: "W-0121", date: "1 December", year: 2025, amount: 36, state: "Paid" },
        { id: "W-0109", date: "1 November", year: 2025, amount: 36, state: "Paid" },
      ]}
    />
  )
}
