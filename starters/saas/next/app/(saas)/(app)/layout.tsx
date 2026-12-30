import { AppFrame } from "@/components/saas/app-frame"

/**
 * AppFrame sends people without a session to the sign-in page, in the browser only.
 * Before you show real data, check the session here on the server as well, and again
 * in every function that reads or changes something.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppFrame>{children}</AppFrame>
}
