"use client"

import * as React from "react"

import { FaqColumns } from "@/components/swank/blocks/faq-columns"
import { PricingPlans } from "@/components/swank/blocks/pricing-plans"
import { SectionHeading } from "@/components/swank/section-heading"
import { SiteFrame } from "@/components/saas/site-frame"
import { useNav } from "@/components/saas/nav"
import { useSession } from "@/lib/saas/auth"
import { plans, product, questions } from "@/lib/saas/config"

export function Plans({ heading }: { heading: React.ReactNode }) {
  const nav = useNav()
  const session = useSession()
  return (
    <PricingPlans
      heading={heading}
      plans={plans.map(({ id, name, text, monthly, yearly, features }) => ({ id, name, text, monthly, yearly, features, action: monthly ? `Choose ${name}` : "Start free", best: id === "studio" ? "Most teams pick this" : undefined }))}
      onChoose={(id, period) => {
        const checkout = `/checkout?plan=${id}&period=${period}`
        if (session) nav.go(id === "free" ? "/settings/billing" : checkout)
        else nav.go(id === "free" ? "/sign-up" : `/sign-up?next=${encodeURIComponent(checkout)}`)
      }}
    />
  )
}

export function Questions() {
  return <FaqColumns title="Questions" text="The ones we hear most." contact={{ title: "Something else?", text: "A person answers, within one working day.", link: { label: "Write to us", href: `mailto:${product.email}` } }} items={questions} />
}

export function Pricing() {
  return (
    <SiteFrame>
      <div className="pt-8 sm:pt-14">
        <Plans
          heading={
            <>
              <SectionHeading as="h1" title="One price for the whole team">
                Start free. Move up when three projects at once are not enough.
              </SectionHeading>
              <h2 className="sr-only">Plans</h2>
            </>
          }
        />
      </div>
      <Questions />
    </SiteFrame>
  )
}
