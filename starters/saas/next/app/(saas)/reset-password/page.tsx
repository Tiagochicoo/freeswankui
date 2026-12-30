import type { Metadata } from "next"

import { ResetPassword } from "@/components/saas/auth-pages"

export const metadata: Metadata = { title: "New password" }

export default function Page() {
  return <ResetPassword />
}
