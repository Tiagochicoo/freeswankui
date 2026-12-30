import type { Metadata } from "next"

import { ForgotPassword } from "@/components/saas/auth-pages"

export const metadata: Metadata = { title: "Forgot password" }

export default function Page() {
  return <ForgotPassword />
}
