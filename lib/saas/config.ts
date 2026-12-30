/** The name, plans and texts used on every page. Start here to make the app yours. */
export const product = {
  name: "Corkline",
  tagline: "Client work, on time",
  description: "Projects, hours and deadlines for studios that work with clients.",
  email: "hello@corkline.example",
}

export type PlanId = "free" | "studio" | "agency"
export type Period = "month" | "year"

export type Plan = {
  id: PlanId
  name: string
  text: string
  /** US dollars a month. */
  monthly: number
  /** US dollars a month when paid once a year. */
  yearly: number
  /** Open projects at the same time. */
  projects: number
  people: number
  features: string[]
}

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    text: "For working alone, or trying it out.",
    monthly: 0,
    yearly: 0,
    projects: 3,
    people: 2,
    features: ["3 open projects", "2 people", "Tasks and hours"],
  },
  {
    id: "studio",
    name: "Studio",
    text: "For a small team with steady client work.",
    monthly: 29,
    yearly: 24,
    projects: 12,
    people: 8,
    features: ["12 open projects", "8 people", "Hour budgets and warnings", "A weekly summary by email"],
  },
  {
    id: "agency",
    name: "Agency",
    text: "For several teams under one roof.",
    monthly: 79,
    yearly: 64,
    projects: 100,
    people: 40,
    features: ["100 open projects", "40 people", "Everything in Studio", "Admin roles", "Help within one working day"],
  },
]

export const planOf = (id: string | null | undefined) => plans.find((plan) => plan.id === id) ?? plans[0]
export const priceOf = (plan: Plan, period: Period) => (period === "year" ? plan.yearly * 12 : plan.monthly)

export const questions = [
  { question: "Can I try it before I pay?", answer: "Yes. The Free plan has no end date and needs no card. Move up when you have more than three projects open at once." },
  { question: "What counts as an open project?", answer: "Every project that is not marked as done. Finished projects stay readable on all plans and never count." },
  { question: "Do my clients need an account?", answer: "No. Clients are names on a project. Only the people who do the work need a place in your team." },
  { question: "What happens if I move to a smaller plan?", answer: "Nothing gets deleted. We ask you to finish or close projects first, so that you decide which ones stay open." },
  { question: "Can I stop at any time?", answer: "Yes, from the billing page. You keep your plan until the end of the time you paid for." },
]
