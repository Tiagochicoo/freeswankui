"use client"

import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { DatePicker } from "@/components/swank/date-picker"
import { Dialog } from "@/components/swank/dialog"
import { NumberInput } from "@/components/swank/number-input"
import { Select } from "@/components/swank/select"
import { TextField } from "@/components/swank/text-field"
import { toast } from "@/components/swank/toaster"
import { messageOf } from "@/components/saas/act"
import { useNav } from "@/components/saas/nav"
import { api, LimitError } from "@/lib/saas/api"
import { fromDay, toDay } from "@/lib/saas/format"
import type { Project } from "@/lib/saas/types"
import { refresh, useData } from "@/lib/saas/use-data"

/** Starting points for a new project. Change them to what your customers do. */
export const starters = [
  { value: "blank", label: "Empty", tasks: [] as string[] },
  { value: "website", label: "Website", tasks: ["Agree on the pages", "Collect texts and photos", "Design the start page", "Build the pages", "Test on a phone", "Go live"] },
  { value: "identity", label: "Identity", tasks: ["Talk to the client's customers", "Show two directions", "Refine the chosen one", "Hand over the files"] },
]



/** Creates a project, or changes the one you pass in. */
export function ProjectDialog({ open, onOpenChange, project }: { open: boolean; onOpenChange: (open: boolean) => void; project?: Project }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={project ? "Edit project" : "New project"} description={project ? undefined : "You can change all of this later."}>
      {open && <ProjectForm project={project} onClose={() => onOpenChange(false)} />}
    </Dialog>
  )
}

function ProjectForm({ project, onClose }: { project?: Project; onClose: () => void }) {
  const nav = useNav()
  const { data: members } = useData("members", api.members)
  const { data: profile } = useData("profile", api.profile)
  const [name, setName] = React.useState(project?.name ?? "")
  const [client, setClient] = React.useState(project?.client ?? "")
  const [chosenLead, setLead] = React.useState(project?.lead)
  const [due, setDue] = React.useState<Date | undefined>(() => (project ? fromDay(project.due) : undefined))
  const [budget, setBudget] = React.useState(project?.budget ?? 40)
  const [starter, setStarter] = React.useState("blank")
  const [tried, setTried] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState<{ text: string; limit: boolean }>()
  const lead = chosenLead ?? profile?.id

  const wrong = {
    name: name.trim() ? undefined : "Give the project a name",
    client: client.trim() ? undefined : "Who is it for?",
    due: due ? undefined : "Pick the day it should be done",
  }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTried(true)
    const form = event.currentTarget
    if (wrong.name || wrong.client || !due || !lead) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus())
      return
    }
    setBusy(true)
    setProblem(undefined)
    const values = { name: name.trim(), client: client.trim(), lead, due: toDay(due), budget }
    try {
      if (project) {
        await api.saveProject(project.id, values)
        toast("Project saved", { tone: "success" })
      } else {
        const id = await api.createProject({ ...values, tasks: starters.find((item) => item.value === starter)?.tasks ?? [] })
        toast(`${values.name} is ready`, { tone: "success" })
        nav.go(`/projects/${id}`)
      }
      refresh()
      onClose()
    } catch (error) {
      setProblem({ text: messageOf(error), limit: error instanceof LimitError })
      setBusy(false)
    }
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-4">
      <TextField label="Name" autoFocus value={name} onValueChange={setName} placeholder="Online shop" maxLength={60} error={tried ? wrong.name : undefined} />
      <TextField label="Client" value={client} onValueChange={setClient} placeholder="Puddle Bakery" error={tried ? wrong.client : undefined} />
      <div className="grid gap-4 sm:grid-cols-2">
        <DatePicker label="Due" value={due} onValueChange={setDue} min={project ? undefined : new Date()} error={tried ? wrong.due : undefined} />
        <NumberInput label="Hour budget" value={budget} onValueChange={setBudget} min={1} max={2000} />
      </div>
      <Select
        label="Lead"
        value={lead}
        onValueChange={setLead}
        placeholder={members ? "Pick a person" : "Loading people"}
        options={(members ?? []).filter((member) => !member.invited).map((member) => ({ value: member.id, label: member.name }))}
      />
      {!project && <Select label="Start with" value={starter} onValueChange={setStarter} options={starters.map(({ value, label, tasks }) => ({ value, label, description: tasks.length ? `${tasks.length} tasks to begin with` : "No tasks yet" }))} />}
      {problem && (
        <div role="alert" className="rounded-xl bg-amber-500/12 p-3 text-pretty text-amber-900 dark:text-amber-200">
          {problem.text}
          {problem.limit && (
            <SwankButton
              size="sm"
              className="mt-2 flex"
              onClick={() => {
                onClose()
                nav.go("/settings/billing")
              }}
            >
              Compare plans
            </SwankButton>
          )}
        </div>
      )}
      <div className="flex justify-end gap-2 pt-1 max-sm:*:h-10 max-sm:*:flex-1">
        <SwankButton onClick={onClose}>Cancel</SwankButton>
        <SwankButton type="submit" variant="primary" loading={busy}>
          {project ? "Save" : "Create project"}
        </SwankButton>
      </div>
    </form>
  )
}
