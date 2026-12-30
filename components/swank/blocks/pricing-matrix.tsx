import { Check, Minus } from "lucide-react"

import { ActionLink } from "@/components/swank/action-link"
import { cn } from "@/lib/utils"

export type MatrixRow = { label: string; hint?: string; /** One per plan. True and false show marks. */ values: (boolean | string)[] }

export function PricingMatrix({
  plans,
  groups,
  className,
}: {
  plans: { name: string; price: string; action: { label: string; href: string }; best?: boolean }[]
  groups: { title: string; rows: MatrixRow[] }[]
  className?: string
}) {
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-14", className)}>
      <div className="overflow-x-auto rounded-3xl bg-card shadow-xs ring-1 ring-border/70">
        <table className="w-full min-w-140 table-fixed text-left text-sm">
          <thead>
            <tr className="border-b border-border/70">
              <th className="w-[34%] p-5 align-bottom font-normal text-muted-foreground">Compare the plans</th>
              {plans.map((plan) => (
                <th key={plan.name} scope="col" className={cn("p-5 font-normal", plan.best && "bg-brand-500/6")}>
                  <span className="font-semibold">{plan.name}</span>
                  <span className="mt-0.5 block text-muted-foreground">{plan.price}</span>
                  <ActionLink href={plan.action.href} tone={plan.best ? "solid" : "outline"} className="mt-4 h-9 w-full px-3 text-[13px]">
                    {plan.action.label}
                  </ActionLink>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.title}>
              <tr>
                <th scope="colgroup" colSpan={plans.length + 1} className="bg-muted/40 px-5 py-2.5 text-[13px] font-medium">
                  {group.title}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-t border-border/60 transition-colors hover:bg-muted/30">
                  <th scope="row" className="px-5 py-3.5 font-normal">
                    {row.label}
                    {row.hint && <span className="block text-[13px] text-muted-foreground">{row.hint}</span>}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={plans[i].name} className={cn("px-5 py-3.5 tabular-nums", plans[i].best && "bg-brand-500/6")}>
                      {value === true ? (
                        <Check aria-label="Included" className="size-4.5 text-brand-600 dark:text-brand-400" />
                      ) : value === false ? (
                        <Minus aria-label="Not included" className="size-4 text-muted-foreground/50" />
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  )
}
