import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"

export default function Demo() {
  return <div className="flex items-center gap-6"><SwankAvatar name="Mina Okoye" className="size-10 text-sm" /><AvatarStack names={["Ana Beck", "Omar Haddad", "Julia Stone", "Kenji Mori"]} /></div>
}
