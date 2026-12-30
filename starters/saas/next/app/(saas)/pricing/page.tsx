import type { Metadata } from "next"

import { Pricing } from "@/components/saas/pricing"

export const metadata: Metadata = { title: "Pricing" }

export default function Page() {
  return <Pricing />
}
