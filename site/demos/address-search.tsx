import * as React from "react"

import { type Address, AddressSearch } from "@/components/swank/address-search"

// Stands in for your address service.
const streets: [string, string, string][] = [
  ["Lantern Street", "4100", "Overby"],
  ["Lantern Square", "4102", "Overby"],
  ["Larch Lane", "4180", "Milden"],
  ["Mill Lantern Road", "5220", "Tarnholm"],
  ["Orchard Walk", "4110", "Overby"],
  ["Old Ferry Road", "5201", "Tarnholm"],
  ["Station Road", "4181", "Milden"],
]
const search = async (query: string): Promise<Address[]> => {
  await new Promise((done) => setTimeout(done, 250))
  const number = query.match(/\d+/)?.[0]
  const words = query
    .toLowerCase()
    .replace(/\d+/g, "")
    .split(/[\s,]+/)
    .filter(Boolean)
  return streets
    .filter((row) => words.every((word) => row.join(" ").toLowerCase().includes(word)))
    .slice(0, 4)
    .map(([street, postcode, city], i) => ({ street: `${street} ${number ?? 12 + i * 7}`, postcode, city, country: "Denmark" }))
}

export default function Demo() {
  const [address, setAddress] = React.useState<Address>()
  return <AddressSearch label="Delivery address" className="max-w-sm" onSearch={search} value={address} onValueChange={setAddress} />
}
