import type { Doc } from "../doc-types"

export default {
  usage: `import { ProfileMenu } from "@/components/swank/profile-menu"

<ProfileMenu user={user} items={items} />`,
  api: [
    {
      component: "ProfileMenu",
      props: [
        { name: "user", type: "{ name: string; email: string; plan?: string }", description: "The signed-in person." },
        { name: "complete", type: "number", description: "Percent of the profile that is filled in." },
        { name: "onComplete", type: "() => void", description: "Called when someone presses the profile progress." },
        {
          name: "items",
          type: "{ label: string; icon: React.ReactNode; detail?: string; onSelect?: () => void }[]",
          description: "The rows to show, in order.",
        },
        { name: "onSignOut", type: "() => void", description: "Adds the last row, and is called when it is pressed." },
      ],
    },
  ],
} satisfies Doc
