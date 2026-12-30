"use client"

import { Broken } from "@/components/saas/states"

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <Broken onRetry={reset} />
}
