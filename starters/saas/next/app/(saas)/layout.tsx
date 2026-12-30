import { NextNav } from "@/components/saas/next-nav"

export default function Layout({ children }: { children: React.ReactNode }) {
  return <NextNav>{children}</NextNav>
}
