import type { Metadata } from "next"

import { ProjectPage } from "@/components/saas/project"

export const metadata: Metadata = { title: "Project" }

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ProjectPage id={id} />
}
