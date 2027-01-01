import { type ServiceDay, ServiceStatus, type StatusIncident, type StatusService } from "@/components/swank/service-status"

const history = (trouble: Record<number, ServiceDay>): ServiceDay[] => Array.from({ length: 90 }, (_, i) => trouble[89 - i] ?? { state: "up" })
const services: StatusService[] = [
  { name: "Website", detail: "Pages and sign-in", days: history({ 41: { state: "slow", minutes: 24, note: "Slow pages" } }) },
  {
    name: "File uploads",
    detail: "Photos and documents",
    days: history({
      0: { state: "slow", minutes: 38, note: "Uploads take longer" },
      17: { state: "down", minutes: 72, note: "Uploads failed" },
      18: { state: "slow", minutes: 15, note: "Uploads take longer" },
      66: { state: "slow", minutes: 31, note: "Uploads take longer" },
    }),
  },
  {
    name: "Email",
    detail: "Receipts and reminders",
    days: history({ 8: { state: "slow", minutes: 54, note: "Late delivery" }, 52: { state: "down", minutes: 19, note: "Emails on hold" } }),
  },
]
const incidents: StatusIncident[] = [
  {
    id: "uploads",
    title: "Large uploads are slow",
    updates: [
      { time: "14:20", stage: "Fixing", text: "We are adding room to the storage queue. Small files are back to normal speed." },
      { time: "13:52", stage: "Found", text: "One storage server is handling more files than it should." },
    ],
  },
  {
    id: "email",
    title: "Receipts arrived late",
    solved: "3 June",
    updates: [
      { time: "10:05", stage: "Solved", text: "Every waiting email has been sent. Nothing was lost." },
      { time: "09:11", stage: "Looking into it", text: "Some receipts take up to an hour." },
    ],
  },
]

export default function Demo() {
  return <ServiceStatus className="max-w-3xl" services={services} incidents={incidents} today={new Date(2027, 5, 11)} checked="a minute ago" />
}
