const day = 86_400_000

const pad = (value: number) => String(value).padStart(2, "0")
/** The calendar day of a Date, as 2027-04-30. */
export const toDay = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
export const fromDay = (text: string) => {
  const [year, month, date] = text.split("-").map(Number)
  return new Date(year, month - 1, date)
}
export const addDays = (text: string, days: number) => new Date(Date.parse(text) + days * day).toISOString().slice(0, 10)
export const daysUntil = (text: string, today: string) => Math.round((Date.parse(text) - Date.parse(today)) / day)

export const shortDate = (text: string) => new Date(text).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
export const longDate = (text: string) => new Date(text).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })

export function dueText(due: string, today: string) {
  const days = daysUntil(due, today)
  if (days === 0) return "Today"
  if (days === 1) return "Tomorrow"
  if (days === -1) return "Yesterday"
  if (days < 0) return `${-days} days late`
  return days < 14 ? `In ${days} days` : shortDate(due)
}

export function ago(at: string, now: Date) {
  const minutes = Math.max(0, Math.round((now.getTime() - Date.parse(at)) / 60_000))
  if (minutes < 1) return "Just now"
  if (minutes < 60) return `${minutes} min ago`
  if (minutes < 60 * 24) return `${Math.floor(minutes / 60)} h ago`
  const days = Math.floor(minutes / 60 / 24)
  return days === 1 ? "Yesterday" : days < 7 ? `${days} days ago` : shortDate(at)
}

export const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: value % 1 ? 2 : 0 })
export const count = (value: number, one: string, many = `${one}s`) => `${value.toLocaleString("en-US")} ${value === 1 ? one : many}`
export const isEmail = (text: string) => /^\S+@\S+\.\S+$/.test(text)
export const slugOf = (text: string) => text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
