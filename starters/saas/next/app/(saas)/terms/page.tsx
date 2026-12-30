import type { Metadata } from "next"

import { Legal } from "@/components/saas/legal"

export const metadata: Metadata = { title: "Terms" }

export default function Page() {
  return <Legal page="terms" />
}
