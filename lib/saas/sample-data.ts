import { addDays, toDay } from "@/lib/saas/format"
import type { Activity, Invoice, Member, Notice, Preferences, Profile, Project, Week, Workspace } from "@/lib/saas/types"

export type Store = {
  profile: Profile
  workspace: Workspace
  members: Member[]
  projects: Project[]
  activity: Activity[]
  weeks: Week[]
  notices: Notice[]
  invoices: Invoice[]
  preferences: Preferences
}

const preferences: Preferences = { weekly: true, late: true, assigned: true, budget: true, news: false }

/** The last twelve Mondays, oldest first. */
const mondays = (today: string) => {
  const monday = addDays(today, -((new Date(today).getUTCDay() + 6) % 7))
  return Array.from({ length: 12 }, (_, i) => addDays(monday, (i - 11) * 7))
}

/** A small studio with a few months of work. Dates are counted from `now`, so it never looks old. */
export function sampleStore(now: Date): Store {
  const today = toDay(now)
  const on = (days: number) => addDays(today, days)
  const hoursAgo = (hours: number) => new Date(now.getTime() - hours * 3_600_000).toISOString()
  const tasks = (id: string, list: [title: string, done: boolean, who?: string, due?: number][]) =>
    list.map(([title, done, who, due], i) => ({ id: `${id}-${i + 1}`, title, done, who, due: due === undefined ? undefined : on(due) }))
  return {
    profile: { id: "ana", name: "Ana Beck", email: "ana@studiomarlow.example", title: "Studio lead" },
    workspace: {
      name: "Studio Marlow",
      slug: "studio-marlow",
      plan: "studio",
      period: "month",
      renews: on(18),
      card: { brand: "Visa", last4: "4242", expires: "08/29" },
      welcomed: true,
    },
    members: [
      { id: "ana", name: "Ana Beck", email: "ana@studiomarlow.example", role: "Owner", invited: false },
      { id: "mina", name: "Mina Okoye", email: "mina@studiomarlow.example", role: "Admin", invited: false },
      { id: "tom", name: "Tom Reed", email: "tom@studiomarlow.example", role: "Member", invited: false },
      { id: "idris", name: "Idris Kaplan", email: "idris@studiomarlow.example", role: "Member", invited: false },
      { id: "leela", name: "Leela Varma", email: "leela@studiomarlow.example", role: "Member", invited: false },
      { id: "carla", name: "Carla Pinto", email: "carla@studiomarlow.example", role: "Member", invited: true },
    ],
    projects: [
      {
        id: "puddle-shop",
        name: "Online shop",
        client: "Puddle Bakery",
        status: "On track",
        lead: "mina",
        team: ["mina", "tom", "ana"],
        due: on(16),
        started: on(-44),
        hours: 92,
        budget: 140,
        note: "Orders have to close at 6 pm the day before. The bakery wants to change the menu without calling us.",
        tasks: tasks("puddle", [
          ["Map the order steps with the bakery", true, "mina"],
          ["Design the menu page", true, "tom"],
          ["Build the basket", true, "idris"],
          ["Pick a pickup time at checkout", false, "ana", 0],
          ["Write the order emails", false, "ana", 3],
          ["Test on the shop's own tablet", false, "tom", 9],
        ]),
      },
      {
        id: "gable-rebrand",
        name: "New identity",
        client: "Gable Cycles",
        status: "At risk",
        lead: "ana",
        team: ["ana", "leela"],
        due: on(4),
        started: on(-61),
        hours: 108,
        budget: 110,
        note: "The client asked for a third round. Agree on extra hours before we start it.",
        tasks: tasks("gable", [
          ["Talk to five riders", true, "leela"],
          ["Two directions for the logo", true, "leela"],
          ["Agree on extra hours", false, "ana", -1],
          ["Final logo files", false, "leela", 3],
          ["Shop sign for the printer", false, "leela", 4],
        ]),
      },
      {
        id: "tern-app",
        name: "Loyalty app",
        client: "Tern Coffee",
        status: "On track",
        lead: "idris",
        team: ["idris", "tom", "mina", "leela"],
        due: on(47),
        started: on(-20),
        hours: 58,
        budget: 260,
        note: "Start with the stamp card. Gift cards come later.",
        tasks: tasks("tern", [
          ["Sketch the stamp card", true, "tom"],
          ["Try it with ten regulars", true, "mina"],
          ["Connect the till", false, "idris", 6],
          ["Design the empty card", false, "tom", 8],
          ["Plan the launch week", false, "ana", 12],
        ]),
      },
      {
        id: "school-site",
        name: "School website",
        client: "Mosswood School",
        status: "Waiting",
        lead: "tom",
        team: ["tom", "ana"],
        due: on(29),
        started: on(-33),
        hours: 41,
        budget: 90,
        note: "Waiting for photos and the term dates.",
        tasks: tasks("school", [
          ["Agree on the menu", true, "tom"],
          ["Calendar with term dates", false, "tom", 11],
          ["Photos from the school", false, "ana", 2],
          ["Forms for new families", false, "tom", 18],
        ]),
      },
      {
        id: "museum-guide",
        name: "Audio guide",
        client: "Pocket Museum",
        status: "On track",
        lead: "leela",
        team: ["leela", "idris"],
        due: on(62),
        started: on(-9),
        hours: 17,
        budget: 120,
        note: "Twelve stops, each under two minutes, in three languages.",
        tasks: tasks("museum", [
          ["Walk the route with the curator", true, "leela"],
          ["Script for the first three stops", false, "leela", 7],
          ["Choose the voices", false, "leela", 15],
        ]),
      },
      {
        id: "rowan-catalog",
        name: "Spring catalog",
        client: "Rowan Tiles",
        status: "On track",
        lead: "mina",
        team: ["mina", "leela"],
        due: on(23),
        started: on(-27),
        hours: 63,
        budget: 95,
        note: "Printed and as a file. The colors have to match the real tiles.",
        tasks: tasks("rowan", [
          ["Photograph the new range", true, "leela"],
          ["Lay out 48 pages", true, "mina"],
          ["Check the colors on paper", false, "mina", 5],
          ["Send it to the printer", false, "mina", 19],
        ]),
      },
      {
        id: "osprey-booking",
        name: "Booking page",
        client: "Osprey Dental",
        status: "Done",
        lead: "idris",
        team: ["idris", "tom"],
        due: on(-12),
        started: on(-70),
        hours: 74,
        budget: 80,
        note: "Live since last week. Missed calls went down in the first days.",
        tasks: tasks("osprey", [
          ["Show free times", true, "idris"],
          ["Reminder by text message", true, "idris"],
          ["Hand over to the clinic", true, "tom"],
        ]),
      },
      {
        id: "radio-player",
        name: "Web player",
        client: "Radio Linden",
        status: "Done",
        lead: "tom",
        team: ["tom"],
        due: on(-38),
        started: on(-90),
        hours: 66,
        budget: 60,
        note: "Finished six hours over. Next time, plan for older phones.",
        tasks: tasks("radio", [
          ["Player that keeps going between pages", true, "tom"],
          ["Show the song on air", true, "tom"],
        ]),
      },
    ],
    activity: [
      { id: "a1", who: "Mina Okoye", what: "logged 3 hours", project: "puddle-shop", at: hoursAgo(0.6) },
      { id: "a2", who: "Leela Varma", what: "finished “Two directions for the logo”", project: "gable-rebrand", at: hoursAgo(2.2) },
      { id: "a3", who: "Tom Reed", what: "changed the status to Waiting", project: "school-site", at: hoursAgo(5) },
      { id: "a4", who: "Idris Kaplan", what: "added “Connect the till”", project: "tern-app", at: hoursAgo(26) },
      { id: "a5", who: "Ana Beck", what: "invited Carla Pinto", at: hoursAgo(30) },
      { id: "a6", who: "Mina Okoye", what: "finished “Lay out 48 pages”", project: "rowan-catalog", at: hoursAgo(51) },
    ],
    weeks: mondays(today).map((week, i) => ({
      week,
      client: [78, 84, 81, 96, 90, 104, 99, 87, 112, 118, 109, 64][i],
      internal: [22, 18, 26, 20, 24, 17, 21, 30, 19, 16, 20, 9][i],
    })),
    notices: [
      { id: "n1", title: "New identity is almost out of hours", text: "2 of 110 hours are left for Gable Cycles.", to: "/projects/gable-rebrand", at: hoursAgo(1.5), read: false },
      { id: "n2", title: "A task is due today", text: "Pick a pickup time at checkout, for Puddle Bakery.", to: "/projects/puddle-shop", at: hoursAgo(4), read: false },
      { id: "n3", title: "Your invoice is paid", text: "Studio plan, $29.", to: "/settings/billing", at: hoursAgo(290), read: true },
    ],
    invoices: Array.from({ length: 5 }, (_, i) => {
      const date = on(-12 - i * 30)
      return { id: `CL-${1048 - i * 7}`, date, paid: true, lines: [{ text: "Studio plan, one month", amount: 29 }] }
    }),
    preferences,
  }
}

/** What a new account starts with. */
export function emptyStore(profile: Omit<Profile, "id" | "title">, now: Date): Store {
  const today = toDay(now)
  return {
    profile: { id: "me", title: "", ...profile },
    workspace: { name: "My workspace", slug: "my-workspace", plan: "free", period: "month", renews: addDays(today, 30), welcomed: false },
    members: [{ id: "me", name: profile.name, email: profile.email, role: "Owner", invited: false }],
    projects: [],
    activity: [],
    weeks: mondays(today).map((week) => ({ week, client: 0, internal: 0 })),
    notices: [],
    invoices: [],
    preferences,
  }
}
