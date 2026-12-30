import { Bike, CalendarCheck, CreditCard, Fish, Printer, Soup, Thermometer, Wallet, Wine } from "lucide-react"

import { PartnerOrbit } from "@/components/swank/blocks/partner-orbit"

export default function Demo() {
  return (
    <PartnerOrbit
      title="Fits into the kitchen you already have"
      text="Ladle talks to the till, the fridge and the person who brings the fish. You only talk to the guests."
      link={{ label: "See all 64 connections", href: "#connections" }}
      mark={<Soup />}
      rings={[
        [
          { name: "Till", icon: <CreditCard className="text-brand-600 dark:text-brand-400" /> },
          { name: "Fridge sensor", icon: <Thermometer className="text-sky-500" /> },
          { name: "Reservations", icon: <CalendarCheck className="text-emerald-600 dark:text-emerald-400" /> },
        ],
        [
          { name: "Fish market", icon: <Fish className="text-cyan-600 dark:text-cyan-400" /> },
          { name: "Printer", icon: <Printer className="text-foreground" /> },
          { name: "Payroll", icon: <Wallet className="text-violet-600 dark:text-violet-400" /> },
          { name: "Wine cellar", icon: <Wine className="text-rose-600 dark:text-rose-400" /> },
          { name: "Bike courier", icon: <Bike className="text-amber-600 dark:text-amber-400" /> },
        ],
      ]}
    />
  )
}
