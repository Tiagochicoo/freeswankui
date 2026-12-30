import { Bell, CircleUser, Languages } from "lucide-react"

import { ProfileMenu } from "@/components/swank/profile-menu"

export default function Demo() {
  return (
    <ProfileMenu
      user={{ name: "Mina Okoye", email: "mina@harbor.example", plan: "Free" }}
      complete={60}
      items={[
        { label: "Account", icon: <CircleUser /> },
        { label: "Notifications", icon: <Bell />, detail: "3 new" },
        { label: "Language", icon: <Languages />, detail: "English" },
      ]}
    />
  )
}
