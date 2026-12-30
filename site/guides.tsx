import * as React from "react"

import { CodeBlock } from "./code"
import { Article, PageTitle, Section } from "./shell"
import { repo } from "./ui"

const Mono = ({ children }: { children: React.ReactNode }) => <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[13px]">{children}</code>

export const guides: Record<string, { title: string; Guide: React.ComponentType }> = {
  installation: { title: "Installation", Guide: Installation },
  theming: { title: "Theming", Guide: Theming },
}

function Installation() {
  return (
    <Article sections={[{ id: "setup", title: "Set up shadcn/ui" }, { id: "add", title: "Add a page" }, { id: "use", title: "Use it" }, { id: "update", title: "Update later" }]}>
      <PageTitle title="Installation">Add FreeSwankUI to a React project with Tailwind CSS v4.</PageTitle>
      <Section id="setup" title="Set up shadcn/ui">
        <p>Skip this if your project already has a <Mono>components.json</Mono> file.</p>
        <CodeBlock plain code="npx shadcn@latest init" />
      </Section>
      <Section id="add" title="Add a page">
        <p>Each item installs with one command and brings the parts it uses. There is no registry to set up.</p>
        <CodeBlock plain code={`npx shadcn@latest add ${repo}/finance-overview`} />
        <p>The files go in <Mono>components/swank</Mono>, next to your own components. They don't replace anything in <Mono>components/ui</Mono>.</p>
      </Section>
      <Section id="use" title="Use it">
        <CodeBlock code={`import { FinanceOverview } from "@/components/swank/pages/finance-overview"

export default function Page() {
  return <FinanceOverview />
}`} />
        <p>Pages come with sample data, and chat replies are simulated. Replace both with your own.</p>
      </Section>
      <Section id="update" title="Update later">
        <p>The code is yours, so nothing changes on its own. To compare your copy with the newest version, run the command again with <Mono>--diff</Mono>.</p>
        <CodeBlock plain code={`npx shadcn@latest add ${repo}/finance-overview --diff`} />
      </Section>
    </Article>
  )
}

function Theming() {
  return (
    <Article sections={[{ id: "colors", title: "Colors" }, { id: "dark", title: "Dark mode" }, { id: "accent", title: "Accent" }]}>
      <PageTitle title="Theming">FreeSwankUI follows the theme your project already has.</PageTitle>
      <Section id="colors" title="Colors">
        <p>Components use the standard shadcn/ui color variables, such as <Mono>--background</Mono>, <Mono>--primary</Mono> and <Mono>--border</Mono>. Change them in your CSS and every component follows.</p>
        <CodeBlock plain code={`:root {
  --primary: oklch(0.45 0.18 265);
  --primary-foreground: oklch(0.985 0 0);
}`} />
      </Section>
      <Section id="dark" title="Dark mode">
        <p>Add the <Mono>dark</Mono> class to the <Mono>html</Mono> element. This is the shadcn/ui default, so next-themes works too.</p>
        <CodeBlock code={`document.documentElement.classList.toggle("dark")`} />
      </Section>
      <Section id="accent" title="Accent">
        <p>Charts and progress bars use Tailwind's blue, and statuses use green, amber and red. To change the accent, replace the <Mono>blue</Mono> classes in <Mono>components/swank</Mono>.</p>
      </Section>
    </Article>
  )
}
