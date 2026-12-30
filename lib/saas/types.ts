import type { Period, PlanId } from "@/lib/saas/config"

export type Role = "Owner" | "Admin" | "Member"
export type ProjectStatus = "On track" | "At risk" | "Waiting" | "Done"

export type Member = { id: string; name: string; email: string; role: Role; invited: boolean }
export type Task = { id: string; title: string; done: boolean; who?: string; due?: string }

export type Project = {
  id: string
  name: string
  client: string
  status: ProjectStatus
  /** Ids of members. */
  lead: string
  team: string[]
  /** Dates without a time are written as 2027-04-30. */
  due: string
  started: string
  hours: number
  budget: number
  note: string
  tasks: Task[]
}

export type Activity = { id: string; who: string; what: string; project?: string; at: string }
export type Week = { week: string; client: number; internal: number }
export type Notice = { id: string; title: string; text: string; to: string; at: string; read: boolean }

export type Workspace = {
  name: string
  slug: string
  plan: PlanId
  period: Period
  renews: string
  /** Set when a paid plan ends instead of renewing. */
  ends?: string
  card?: { brand: string; last4: string; expires: string }
  /** Hides the first steps on the dashboard. */
  welcomed: boolean
}

export type Invoice = { id: string; date: string; paid: boolean; lines: { text: string; amount: number }[] }
export type Preferences = { weekly: boolean; late: boolean; assigned: boolean; budget: boolean; news: boolean }
export type Profile = { id: string; name: string; email: string; title: string }

export type NewProject = Pick<Project, "name" | "client" | "lead" | "due" | "budget"> & { tasks: string[] }
