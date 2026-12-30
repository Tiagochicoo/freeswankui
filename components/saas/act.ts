import { toast } from "@/components/swank/toaster"
import { refresh } from "@/lib/saas/use-data"

export const messageOf = (error: unknown) => (error instanceof Error ? error.message : "Something went wrong.")

/** Runs a change, reloads what is on screen and says how it went. Returns true if it worked. */
export async function act(change: Promise<unknown>, done?: string, undo?: () => Promise<unknown>) {
  try {
    await change
    if (done) toast(done, { tone: "success", ...(undo && { duration: 8000, action: { label: "Undo", onClick: () => void act(undo()) } }) })
    return true
  } catch (error) {
    toast(messageOf(error), { tone: "error", duration: 7000 })
    return false
  } finally {
    refresh()
  }
}
