"use client"

import { ArrowLeft, Printer } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Brand } from "@/components/saas/brand"
import { SignedIn } from "@/components/saas/app-frame"
import { useNav } from "@/components/saas/nav"
import { NotFound, Ready } from "@/components/saas/states"
import { api } from "@/lib/saas/api"
import { product } from "@/lib/saas/config"
import { longDate, money } from "@/lib/saas/format"
import type { Invoice } from "@/lib/saas/types"
import { useData } from "@/lib/saas/use-data"

export function InvoicePage({ id }: { id: string }) {
  return (
    <SignedIn>
      <Sheet id={id} />
    </SignedIn>
  )
}

/** One page, ready to print or to save as a PDF from the print window. */
function Sheet({ id }: { id: string }) {
  const nav = useNav()
  const { data, error } = useData("invoices", api.invoices)
  const invoice = data?.find((item) => item.id === id)
  if (data && !invoice) return <NotFound />
  return (
    <main className="min-h-dvh bg-muted/40 px-4 py-6 text-sm sm:py-10 print:bg-white print:p-0 print:text-black dark:bg-background">
      <div className="mx-auto max-w-2xl">
        <div className="mb-4 flex justify-between print:hidden">
          <SwankButton variant="ghost" onClick={() => nav.go("/settings/billing")}>
            <ArrowLeft />
            Billing
          </SwankButton>
          <SwankButton disabled={!invoice} onClick={() => window.print()}>
            <Printer />
            Print or save
          </SwankButton>
        </div>
        <Ready data={invoice} error={error}>
          {(found) => <Paper invoice={found} />}
        </Ready>
      </div>
    </main>
  )
}

function Paper({ invoice }: { invoice: Invoice }) {
  const { data: workspace } = useData("workspace", api.workspace)
  const { data: profile } = useData("profile", api.profile)
  const total = invoice.lines.reduce((sum, line) => sum + line.amount, 0)
  return (
    <article className="rounded-2xl bg-card p-6 shadow-sm ring-1 ring-border/70 sm:p-10 print:rounded-none print:bg-white print:p-0 print:shadow-none print:ring-0">
      <header className="flex items-start justify-between gap-6">
        <Brand />
        <div className="text-right">
          <h1 className="text-xl font-semibold tracking-[-0.03em]">Invoice</h1>
          <p className="mt-0.5 text-muted-foreground tabular-nums">{invoice.id}</p>
        </div>
      </header>
      <dl className="mt-10 grid gap-6 sm:grid-cols-3 [&_dd]:mt-1 [&_dt]:text-xs [&_dt]:text-muted-foreground">
        <div>
          <dt>For</dt>
          <dd className="font-medium">{workspace?.name}</dd>
          <dd className="text-muted-foreground">{profile?.email}</dd>
        </div>
        <div>
          <dt>From</dt>
          <dd className="font-medium">{product.name}</dd>
          <dd className="text-muted-foreground">{product.email}</dd>
        </div>
        <div className="sm:text-right">
          <dt>Date</dt>
          <dd className="font-medium">{longDate(invoice.date)}</dd>
          <dd className="text-emerald-700 dark:text-emerald-400">{invoice.paid ? "Paid" : "Not paid yet"}</dd>
        </div>
      </dl>
      <table className="mt-10 w-full tabular-nums">
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted-foreground *:pb-2 *:font-normal">
            <th scope="col">What</th>
            <th scope="col" className="text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.lines.map((line) => (
            <tr key={line.text} className="border-b border-border/70 *:py-3.5">
              <td>{line.text}</td>
              <td className="text-right">{money(line.amount)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="text-base font-semibold *:pt-4">
            <th scope="row" className="text-left">Total</th>
            <td className="text-right">{money(total)}</td>
          </tr>
        </tfoot>
      </table>
      <p className="mt-14 text-xs text-muted-foreground">Questions about this invoice? Write to {product.email}.</p>
    </article>
  )
}
