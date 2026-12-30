"use client"

import { SiteFrame } from "@/components/saas/site-frame"
import { product } from "@/lib/saas/config"

const pages = {
  terms: {
    title: "Terms",
    parts: [
      ["What you get", "Say what the service does, and what each plan includes."],
      ["Paying and stopping", "Say when you charge, how people cancel, and when they get money back."],
      ["Your content", "Say that people own what they put in, and what you need to do with it to run the service."],
      ["When something goes wrong", "Say what you promise, what you don't, and which law applies."],
    ],
  },
  privacy: {
    title: "Privacy",
    parts: [
      ["What we collect", "List every kind of data, also what your tools collect for you."],
      ["Why we need it", "Give the reason for each kind of data."],
      ["Who else sees it", "Name the companies you share it with, such as your payment provider."],
      ["Your rights", "Say how people get a copy of their data, or have it deleted."],
    ],
  },
}

/** An outline, so the links lead somewhere. Have a lawyer write the real text. */
export function Legal({ page }: { page: keyof typeof pages }) {
  const { title, parts } = pages[page]
  return (
    <SiteFrame>
      <article className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
        <h1 className="text-4xl font-semibold tracking-[-0.04em]">{title}</h1>
        <p className="mt-6 rounded-2xl border border-dashed border-foreground/25 p-4 text-sm leading-6 text-pretty text-muted-foreground">
          This is an outline, not a legal text. Replace it with your own before {product.name} has real customers.
        </p>
        {parts.map(([heading, text]) => (
          <section key={heading} className="mt-10">
            <h2 className="text-lg font-semibold tracking-[-0.02em]">{heading}</h2>
            <p className="mt-2 leading-7 text-pretty text-muted-foreground">{text}</p>
          </section>
        ))}
      </article>
    </SiteFrame>
  )
}
