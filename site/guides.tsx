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
        <p>You can move on if there is already a <Mono>components.json</Mono> file.</p>
        <CodeBlock plain code="npx shadcn@latest init" />
      </Section>
      <Section id="add" title="Add a page">
        <p>Each item installs with one command and brings the parts it uses. There is no registry to set up.</p>
        <CodeBlock plain code={`npx shadcn@latest add ${repo}/finance-overview`} />
        <p>The first install also adds the highlight color to your CSS file. You can change it, and everything else about the look, in the <a href="#/studio" className="font-medium underline underline-offset-4">theme studio</a>.</p>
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
    <Article sections={[{ id: "studio", title: "Theme studio" }, { id: "colors", title: "Colors" }, { id: "highlight", title: "Highlight color" }, { id: "corners", title: "Corners and fonts" }, { id: "dark", title: "Dark mode" }]}>
      <PageTitle title="Theming">FreeSwankUI follows the theme your project already has. You can also make a new one here.</PageTitle>
      <Section id="studio" title="Theme studio">
        <p>Pick colors, corners and fonts in the <a href="#/studio" className="font-medium underline underline-offset-4">theme studio</a> and watch real pages change with them. It gives you one command that sets up light and dark in your project, and it keeps text readable whatever you pick.</p>
        <p>The starting themes install by name:</p>
        <CodeBlock plain code={`npx shadcn@latest add --yes ${repo}/theme-moss`} />
      </Section>
      <Section id="colors" title="Colors">
        <p>Components use the standard shadcn/ui color variables, such as <Mono>--background</Mono>, <Mono>--primary</Mono> and <Mono>--border</Mono>. Change them in your CSS and every component follows.</p>
        <CodeBlock plain code={`:root {
  --primary: oklch(0.45 0.18 265);
  --primary-foreground: oklch(0.985 0 0);
}`} />
      </Section>
      <Section id="highlight" title="Highlight color">
        <p>Links, charts, switches and selections use a highlight color in eleven steps, from <Mono>--brand-50</Mono> to <Mono>--brand-950</Mono>. The install command adds them to your CSS file, set to Tailwind's blue. Point them at another Tailwind color to change them all:</p>
        <CodeBlock plain code={`:root {
  --brand-50: var(--color-teal-50);
  --brand-100: var(--color-teal-100);
  /* and so on, up to 950 */
}`} />
        <p>If you copy files by hand, add the steps once with this command. Without them, highlights have no color.</p>
        <CodeBlock plain code={`npx shadcn@latest add ${repo}/brand-colors`} />
        <p>Charts with several lines also read <Mono>--series-2</Mono> to <Mono>--series-5</Mono>, if you set them. Statuses stay green, amber and red in every theme.</p>
      </Section>
      <Section id="corners" title="Corners and fonts">
        <p>Corners follow <Mono>--radius</Mono>, and text follows <Mono>--font-sans</Mono>. Both are part of every shadcn/ui project.</p>
      </Section>
      <Section id="dark" title="Dark mode">
        <p>Add the <Mono>dark</Mono> class to the <Mono>html</Mono> element. This is the shadcn/ui default, so next-themes works too.</p>
        <CodeBlock code={`document.documentElement.classList.toggle("dark")`} />
      </Section>
    </Article>
  )
}
