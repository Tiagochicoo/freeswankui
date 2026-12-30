import { SwankButton } from "@/components/swank/button"
import { toast, Toaster } from "@/components/swank/toaster"

export default function Demo() {
  return (
    <div className="relative flex h-48 w-full max-w-sm flex-col items-center gap-2">
      <div className="flex gap-2">
        <SwankButton
          onClick={() =>
            toast("Project archived", {
              description: "It is out of your sidebar now.",
              action: { label: "Undo", onClick: () => toast("Project restored", { tone: "success" }) },
            })
          }
        >
          Archive
        </SwankButton>
        <SwankButton
          variant="primary"
          onClick={() =>
            toast.promise(new Promise((resolve) => setTimeout(resolve, 1600)), {
              loading: "Sending invites",
              success: "Invites sent",
              error: "Invites were not sent",
            })
          }
        >
          Send invites
        </SwankButton>
      </div>
      <Toaster className="absolute inset-x-0 mx-auto" />
    </div>
  )
}
