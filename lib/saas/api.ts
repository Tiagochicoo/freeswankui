/**
 * CONNECT YOUR BACKEND HERE.
 *
 * Every screen reads and writes through the functions in this file, and nowhere else.
 * They keep sample data in this browser. Replace each body with a call to your own
 * server and keep the names and the types, and the screens keep working.
 *
 * Your server must check on every request who is asking and what they may see or change.
 * Nothing in the browser can do that for you.
 */
import { plans, planOf, priceOf, type Period, type PlanId } from "@/lib/saas/config"
import { addDays, slugOf, toDay } from "@/lib/saas/format"
import { emptyStore, sampleStore, type Store } from "@/lib/saas/sample-data"
import type { Member, NewProject, Preferences, Profile, Project, ProjectStatus, Role, Task, Workspace } from "@/lib/saas/types"

const storeKey = "saas-sample-data"
const moodKey = "saas-sample-server"

/** How the pretend server behaves, to see the loading and error states. */
export type Mood = "normal" | "slow" | "failing"

let memory: Store | undefined
let mood: Mood | undefined

function read(): Store {
  if (memory) return memory
  try {
    const saved = localStorage.getItem(storeKey)
    if (saved) return (memory = JSON.parse(saved) as Store)
  } catch {
    // Storage can be blocked or broken. The data then lasts until the page reloads.
  }
  return (memory = sampleStore(new Date()))
}

function write(change: Partial<Store>) {
  memory = { ...read(), ...change }
  try {
    localStorage.setItem(storeKey, JSON.stringify(memory))
  } catch {
    // See above.
  }
}

const copy = <T,>(value: T): T => structuredClone(value)
const newId = () => Math.random().toString(36).slice(2, 10)

/** Stands in for the network. */
export async function pretend() {
  const now = sample.mood()
  await new Promise((done) => setTimeout(done, now === "slow" ? 2500 : 350))
  if (now === "failing") throw new Error("The server did not answer. Check your connection and try again.")
}

const note = (what: string, project?: string) => [{ id: newId(), who: read().profile.name, what, project, at: new Date().toISOString() }, ...read().activity].slice(0, 60)
const changeProject = (id: string, change: (project: Project) => Project) => read().projects.map((project) => (project.id === id ? change(project) : project))

const isOpen = (project: Project) => project.status !== "Done"
const atLimit = () => read().projects.filter(isOpen).length >= planOf(read().workspace.plan).projects

/** Thrown when a plan has no room left, so a screen can offer the next one. */
export class LimitError extends Error {}
const limitError = () => {
  const plan = planOf(read().workspace.plan)
  return new LimitError(`The ${plan.name} plan has room for ${plan.projects} open projects. Finish one, or move to a bigger plan.`)
}

export const api = {
  async profile(): Promise<Profile> {
    await pretend()
    return copy(read().profile)
  },
  async saveProfile(change: Pick<Profile, "name" | "email" | "title">) {
    await pretend()
    const { profile, members } = read()
    write({ profile: { ...profile, ...change }, members: members.map((member) => (member.id === profile.id ? { ...member, name: change.name, email: change.email } : member)) })
  },

  async workspace(): Promise<Workspace> {
    await pretend()
    return copy(read().workspace)
  },
  async saveWorkspace(change: Partial<Pick<Workspace, "name" | "slug" | "welcomed">>) {
    await pretend()
    write({ workspace: { ...read().workspace, ...change } })
  },

  async projects(): Promise<Project[]> {
    await pretend()
    return copy(read().projects)
  },
  /** Returns null when there is no such project. */
  async project(id: string): Promise<Project | null> {
    await pretend()
    return copy(read().projects.find((project) => project.id === id) ?? null)
  },
  async createProject({ tasks, ...given }: NewProject): Promise<string> {
    await pretend()
    if (atLimit()) throw limitError()
    const id = `${slugOf(given.name) || "project"}-${newId().slice(0, 4)}`
    const project: Project = {
      ...given,
      id,
      status: "On track",
      team: [given.lead],
      started: toDay(new Date()),
      hours: 0,
      note: "",
      tasks: tasks.map((title) => ({ id: newId(), title, done: false })),
    }
    write({ projects: [project, ...read().projects] })
    write({ activity: note(`started ${given.name}`, id) })
    return id
  },
  async saveProject(id: string, change: Partial<Pick<Project, "name" | "client" | "lead" | "due" | "budget" | "note">>) {
    await pretend()
    write({
      projects: changeProject(id, (project) => ({
        ...project,
        ...change,
        team: change.lead && !project.team.includes(change.lead) ? [change.lead, ...project.team] : project.team,
      })),
    })
  },
  async setStatus(id: string, status: ProjectStatus) {
    await pretend()
    const project = read().projects.find((item) => item.id === id)
    if (project?.status === "Done" && status !== "Done" && atLimit()) throw limitError()
    write({ projects: changeProject(id, (item) => ({ ...item, status })) })
    write({ activity: note(`changed the status to ${status}`, id) })
  },
  async deleteProject(id: string) {
    await pretend()
    write({ projects: read().projects.filter((project) => project.id !== id), notices: read().notices.filter((notice) => notice.to !== `/projects/${id}`) })
  },
  async restoreProject(project: Project) {
    await pretend()
    if (!read().projects.some((item) => item.id === project.id)) write({ projects: [project, ...read().projects] })
  },

  async addTask(projectId: string, task: Omit<Task, "id" | "done">) {
    await pretend()
    write({ projects: changeProject(projectId, (project) => ({ ...project, tasks: [...project.tasks, { ...task, id: newId(), done: false }] })) })
    write({ activity: note(`added “${task.title}”`, projectId) })
  },
  async setTaskDone(projectId: string, taskId: string, done: boolean) {
    await pretend()
    const title = read().projects.find((project) => project.id === projectId)?.tasks.find((task) => task.id === taskId)?.title
    write({ projects: changeProject(projectId, (project) => ({ ...project, tasks: project.tasks.map((task) => (task.id === taskId ? { ...task, done } : task)) })) })
    write({ activity: note(`${done ? "finished" : "opened"} “${title}”`, projectId) })
  },
  async deleteTask(projectId: string, taskId: string) {
    await pretend()
    write({ projects: changeProject(projectId, (project) => ({ ...project, tasks: project.tasks.filter((task) => task.id !== taskId) })) })
  },
  async logHours(projectId: string, hours: number) {
    await pretend()
    const { weeks } = read()
    write({
      projects: changeProject(projectId, (project) => ({ ...project, hours: project.hours + hours })),
      weeks: weeks.map((week, i) => (i === weeks.length - 1 ? { ...week, client: week.client + hours } : week)),
    })
    write({ activity: note(`logged ${hours} ${hours === 1 ? "hour" : "hours"}`, projectId) })
  },

  async weeks() {
    await pretend()
    return copy(read().weeks)
  },
  async activity() {
    await pretend()
    return copy(read().activity)
  },

  async members(): Promise<Member[]> {
    await pretend()
    return copy(read().members)
  },
  async invite(emails: string[], role: Role) {
    await pretend()
    const { members, workspace } = read()
    const fresh = emails.filter((email) => !members.some((member) => member.email === email))
    const plan = planOf(workspace.plan)
    if (members.length + fresh.length > plan.people) throw new LimitError(`The ${plan.name} plan has room for ${plan.people} people. Move to a bigger plan to invite more.`)
    write({ members: [...members, ...fresh.map((email) => ({ id: newId(), name: email.split("@")[0], email, role, invited: true }))] })
    if (fresh.length) write({ activity: note(`invited ${fresh.length === 1 ? fresh[0] : `${fresh.length} people`}`) })
  },
  async setRole(id: string, role: Role) {
    await pretend()
    write({ members: read().members.map((member) => (member.id === id ? { ...member, role } : member)) })
  },
  async removeMember(id: string) {
    await pretend()
    const { members, projects, profile } = read()
    write({
      members: members.filter((member) => member.id !== id),
      projects: projects.map((project) => ({
        ...project,
        lead: project.lead === id ? profile.id : project.lead,
        team: project.team.filter((member) => member !== id),
        tasks: project.tasks.map((task) => (task.who === id ? { ...task, who: undefined } : task)),
      })),
    })
  },

  async notices() {
    await pretend()
    return copy(read().notices)
  },
  async readNotices() {
    await pretend()
    write({ notices: read().notices.map((notice) => ({ ...notice, read: true })) })
  },
  async preferences(): Promise<Preferences> {
    await pretend()
    return copy(read().preferences)
  },
  async savePreferences(preferences: Preferences) {
    await pretend()
    write({ preferences })
  },

  async invoices() {
    await pretend()
    return copy(read().invoices)
  },
  /**
   * Nobody gets charged. In a real app this opens the checkout of your payment provider,
   * and the plan only changes once the provider tells your server that it was paid.
   */
  async pay(planId: PlanId, period: Period) {
    await pretend()
    const plan = planOf(planId)
    const today = toDay(new Date())
    const { workspace, invoices, projects, members } = read()
    const open = projects.filter(isOpen).length
    if (open > plan.projects) throw new LimitError(`${plan.name} has room for ${plan.projects} open projects and you have ${open}. Finish some first.`)
    if (members.length > plan.people) throw new LimitError(`${plan.name} has room for ${plan.people} people and you have ${members.length}. Remove some first.`)
    const last = Math.max(1000, ...invoices.map((invoice) => Number(invoice.id.split("-")[1])))
    write({
      workspace: {
        ...workspace,
        plan: planId,
        period,
        ends: undefined,
        renews: addDays(today, period === "year" ? 365 : 30),
        card: workspace.card ?? { brand: "Visa", last4: "4242", expires: "08/29" },
      },
      invoices: [
        { id: `CL-${last + 7}`, date: today, paid: true, lines: [{ text: `${plan.name} plan, one ${period}`, amount: priceOf(plan, period) }] },
        ...invoices,
      ],
    })
  },
  /** The paid plan stays until the end of the paid time, then it becomes Free. */
  async endPlan() {
    await pretend()
    const { workspace, projects, members } = read()
    const open = projects.filter(isOpen).length
    if (open > plans[0].projects) throw new LimitError(`Free has room for ${plans[0].projects} open projects and you have ${open}. Finish some first.`)
    if (members.length > plans[0].people) throw new LimitError(`Free has room for ${plans[0].people} people and you have ${members.length}. Remove some first.`)
    write({ workspace: { ...workspace, ends: workspace.renews } })
  },
  async keepPlan() {
    await pretend()
    write({ workspace: { ...read().workspace, ends: undefined } })
  },
}

/** Only for the sample data. Delete this together with `components/saas/sample-menu.tsx`. */
export const sample = {
  mood(): Mood {
    if (mood) return mood
    try {
      const saved = localStorage.getItem(moodKey)
      if (saved === "slow" || saved === "failing") return (mood = saved)
    } catch {
      // Storage can be blocked.
    }
    return (mood = "normal")
  },
  setMood(next: Mood) {
    mood = next
    try {
      localStorage.setItem(moodKey, next)
    } catch {
      // Storage can be blocked.
    }
  },
  /** Fills the workspace with the sample studio. */
  fill() {
    const { profile } = read()
    const store = sampleStore(new Date())
    // Keep the person who is signed in, in the place of the sample owner.
    const mine = { name: profile.name, email: profile.email }
    memory = {
      ...store,
      profile: { ...store.profile, ...mine },
      members: store.members.map((member) => (member.id === store.profile.id ? { ...member, ...mine } : member)),
      activity: store.activity.map((item) => (item.who === store.profile.name ? { ...item, who: mine.name } : item)),
    }
    write({})
  },
  /** Leaves an empty workspace, as after signing up. */
  clear() {
    const { profile, workspace } = read()
    memory = emptyStore({ name: profile.name, email: profile.email }, new Date())
    write({ workspace: { ...memory.workspace, name: workspace.name, slug: workspace.slug } })
  },
  /** A sign-in opens the sample studio, a new account starts empty. */
  open(person: { name: string; email: string }, fresh: boolean) {
    if (fresh) {
      memory = emptyStore(person, new Date())
      return write({})
    }
    if (read().profile.email === person.email) return
    memory = sampleStore(new Date())
    write({ profile: { ...memory.profile, ...person } })
    sample.fill()
  },
  person: () => read().profile,
}
