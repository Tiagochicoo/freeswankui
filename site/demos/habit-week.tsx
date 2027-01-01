import * as React from "react"
import { BookOpen, Droplets, Footprints } from "lucide-react"

import { type Habit, HabitWeek } from "@/components/swank/habit-week"

const first: Habit[] = [
  { id: "run", name: "Go for a run", icon: <Footprints />, goal: 3, streak: 5, days: [true, false, true, false, false, false, false] },
  { id: "read", name: "Read ten pages", icon: <BookOpen />, goal: 5, streak: 2, days: [true, true, false, true, false, false, false] },
  { id: "water", name: "Drink enough water", icon: <Droplets />, goal: 4, streak: 8, days: [true, true, true, true, false, false, false] },
]

export default function Demo() {
  const [habits, setHabits] = React.useState(first)
  return <HabitWeek className="max-w-sm" habits={habits} onHabitsChange={setHabits} today={4} />
}
