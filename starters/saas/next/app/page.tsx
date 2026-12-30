import type { Metadata } from "next"

import { Landing } from "@/components/saas/landing"
import { NextNav } from "@/components/saas/next-nav"
import { product } from "@/lib/saas/config"

export const metadata: Metadata = { title: `${product.name}: ${product.tagline}`, description: product.description }

export default function Page() {
  return (
    <NextNav>
      <Landing />
    </NextNav>
  )
}
