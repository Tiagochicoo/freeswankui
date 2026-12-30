import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"
import { CodeBlock } from "./code"
import { Article, PageTitle, Section, Tabs } from "./shell"
import { installCommand, LinkButton, managers, repo, useSize, useTheme, type Manager } from "./ui"

const Mono = ({ children }: { children: React.ReactNode }) => <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[13px]">{children}</code>

const screens = [
  { label: "Landing page", path: "/" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Project", path: "/projects/puddle-shop" },
  { label: "Team", path: "/team" },
  { label: "Billing", path: "/settings/billing" },
]
const live = (path: string) => `#/live/saas-starter${path}?demo=1`

const sections = [
  { id: "install", title: "Install" },
  { id: "inside", title: "What is inside" },
  { id: "connect", title: "Connect your own" },
  { id: "change", title: "Make it yours" },
  { id: "states", title: "See every state" },
]

/** The page about the starter app: a live look, how to install it, and what is not real. */
export function Starter() {
  return (
    <Article sections={sections}>
      <PageTitle title="SaaS starter app">
        A whole product that already works together, from the landing page to the invoice. It is a front end with sample data, so there is no real sign-in, database or payment behind it yet.
      </PageTitle>
      <Look />
      <Section id="install" title="Install">
        <Install />
      </Section>
      <Section id="inside" title="What is inside">
        <p>The sample company is Corkline, which keeps track of projects and hours for small studios. Every screen shares one set of data: log hours on a project and the dashboard, the budget and the activity list all change.</p>
        <Table
          rows={[
            ["Public", "Landing page, pricing, terms, privacy, and a page for wrong addresses"],
            ["Account", "Sign in, create an account, forgot and reset password, three setup steps"],
            ["Work", "Dashboard, projects, a page per project, team with roles and invites"],
            ["Settings", "Profile, workspace, notifications, plans and usage, checkout, printable invoices"],
            ["Everywhere", "Command menu, notifications, plan limits, undo, light and dark, phone layouts"],
          ]}
        />
      </Section>
      <Section id="connect" title="Connect your own">
        <div role="note" className="rounded-xl bg-amber-500/12 p-4 text-[15px] leading-7 text-amber-950 dark:text-amber-100">
          <strong className="font-semibold">The sample sign-in is not security.</strong> Any email and password get in, and pages are only hidden in the browser. Before you show real data, check the session on your server for every page and every request.
        </div>
        <p>All of it goes through two files. Keep the names of the functions, replace what is inside, and the screens keep working.</p>
        <Table
          rows={[
            [<Mono>lib/saas/auth.ts</Mono>, "Signing in, signing up, resetting a password and the session"],
            [<Mono>lib/saas/api.ts</Mono>, "Everything the screens read and change, and the payment"],
          ]}
        />
        <CodeBlock
          code={`// lib/saas/api.ts
async projects(): Promise<Project[]> {
  const response = await fetch("/api/projects")
  if (!response.ok) throw new Error("Your projects did not load.")
  return response.json()
},`}
        />
        <p>Throw an <Mono>Error</Mono> when something fails. Its message shows up on the screen, with a button to try again.</p>
        <p>The function <Mono>pay</Mono> is where your payment provider goes. Change the plan only after the provider has told your server that it was paid.</p>
      </Section>
      <Section id="change" title="Make it yours">
        <Table
          rows={[
            [<Mono>lib/saas/config.ts</Mono>, "Name, description, plans, prices, limits and questions"],
            [<Mono>components/saas/brand.tsx</Mono>, "Logo"],
            [<Mono>components/saas/landing.tsx</Mono>, "Landing page"],
            [<Mono>components/saas/app-frame.tsx</Mono>, "Sidebar, top bar and command menu"],
            [<Mono>components/saas/legal.tsx</Mono>, "Outlines for the terms and the privacy policy. Replace them with real ones."],
          ]}
        />
        <p>Colors, corners and fonts come from your shadcn/ui theme.</p>
      </Section>
      <Section id="states" title="See every state">
        <p>Open <strong className="font-medium">Sample data</strong> in the top bar of the app. It empties the workspace, slows the answers down or makes them fail, so you can see the empty, loading and error states. Once your own data is connected, delete <Mono>components/saas/sample-menu.tsx</Mono> and its one use in <Mono>app-frame.tsx</Mono>.</p>
      </Section>
    </Article>
  )
}

function Look() {
  const { theme } = useTheme()
  const [screen, setScreen] = React.useState(screens[0].label)
  const [box, size] = useSize<HTMLDivElement>()
  const { path } = screens.find((item) => item.label === screen)!
  const scale = size.width / 1360
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="max-w-full overflow-x-auto [scrollbar-width:none]">
          <SegmentedControl label="Screen" options={screens.map((item) => item.label)} value={screen} onValueChange={setScreen} />
        </div>
        <LinkButton look="primary" href={live(path)} className="ml-auto">
          Open the app <ArrowUpRight aria-hidden className="size-3.5" />
        </LinkButton>
      </div>
      <div ref={box} className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted ring-1 ring-border">
        {scale > 0 && (
          <iframe
            key={theme + path}
            title={`${screen} of the starter app`}
            tabIndex={-1}
            src={`./?frame=${theme}-starter-${path.replace(/\W/g, "")}#/live/saas-starter${path}?demo=1&bare=1&theme=${theme}`}
            className="pointer-events-none absolute top-0 left-0 origin-top-left"
            style={{ width: 1360, height: size.height / scale, transform: `scale(${scale})` }}
          />
        )}
        <a href={live(path)} aria-label={`Open the app at: ${screen}`} className="absolute inset-0 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset" />
      </div>
    </div>
  )
}

const kinds = ["Next.js", "Vite", "Other"] as const

function Install() {
  const [kind, setKind] = React.useState<(typeof kinds)[number]>("Next.js")
  const [manager, setManager] = React.useState<Manager>("npm")
  const item = { "Next.js": "saas-starter-next", Vite: "saas-starter-vite", Other: "saas-starter" }[kind]
  return (
    <div>
      <Tabs label="Framework" options={kinds} value={kind} onValueChange={setKind}>
        <SegmentedControl label="Package manager" options={managers} value={manager} onValueChange={setManager} />
      </Tabs>
      <CodeBlock plain code={installCommand(item, manager)} />
      <div className="mt-4 space-y-4">
        {kind === "Next.js" && (
          <>
            <p>For the App Router. Start with a new project, because the command also writes your start page. Answer yes when it asks to replace <Mono>app/page.tsx</Mono>.</p>
            <p>No project yet? This makes one, ready for the command above:</p>
            <CodeBlock plain code="npx shadcn@latest init -t next -d -n my-app && cd my-app" />
          </>
        )}
        {kind === "Vite" && (
          <>
            <p>Start with a new project, and answer yes when it asks to replace <Mono>src/App.tsx</Mono>. The app brings its own small router. On your host, send every address to <Mono>index.html</Mono>, or reloading a page inside the app gives an error.</p>
            <p>No project yet? This makes one, ready for the command above:</p>
            <CodeBlock plain code="npx shadcn@latest init -t vite -d -n my-app && cd my-app" />
          </>
        )}
        {kind === "Other" && (
          <>
            <p>All screens without routes. Pass your router to <Mono>SaasScreens</Mono>, and send every address of the app to this one component.</p>
            <CodeBlock
              code={`import { SaasScreens } from "@/components/saas/saas-app"

<SaasScreens
  nav={{
    path: location.pathname,
    go: (to, options) => navigate(to, options),
    href: (to) => to,
    param: (name) => new URLSearchParams(window.location.search).get(name),
  }}
/>`}
            />
            <p>We test the starter in Next.js and Vite. With other frameworks you may need to turn off server rendering for this route.</p>
          </>
        )}
      </div>
      <p className="mt-4 text-[13px] text-muted-foreground">
        The code is on <a href={`https://github.com/${repo}/tree/master/components/saas`} className="rounded underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">GitHub</a>, under the MIT license.
      </p>
    </div>
  )
}

function Table({ rows }: { rows: [React.ReactNode, string][] }) {
  return (
    <dl className="divide-y divide-border/70 border-y border-border/70 text-sm leading-6">
      {rows.map(([name, text], i) => (
        <div key={i} className={cn("grid gap-x-6 gap-y-1 py-3", typeof name === "string" ? "sm:grid-cols-[7rem_1fr]" : "sm:grid-cols-[17rem_1fr]")}>
          <dt className="font-medium">{name}</dt>
          <dd className="text-muted-foreground">{text}</dd>
        </div>
      ))}
    </dl>
  )
}
