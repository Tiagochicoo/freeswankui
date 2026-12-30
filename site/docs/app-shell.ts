import type { Doc } from "../doc-types"

export default {
  usage: `import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"

<AppShell
  sidebar={
    <AppSidebar
      workspace={{ name: "Acme", mark: <Sparkles /> }}
      sections={[{ label: "Work", items: [{ label: "Home", icon: House }, { label: "Projects", icon: Folder }] }]}
      active="Home"
      onSelect={(label) => {}}
    />
  }
  title={<Breadcrumb items={["Acme", "Home"]} />}
>
  Your page
</AppShell>`,
  examples: [{ file: "inset", title: "Inset", description: "Lifts the content onto a rounded card. The Audit Log page uses it with tabs on top." }],
  api: [
    {
      component: "AppShell",
      props: [
        { name: "sidebar", type: "React.ReactNode", description: "Usually an AppSidebar. It becomes a drawer below the lg breakpoint." },
        { name: "title", type: "React.ReactNode", description: "Left side of the top bar, usually a Breadcrumb." },
        { name: "actions", type: "React.ReactNode", description: "Right side of the top bar." },
        {
          name: "aside",
          type: "React.ReactNode",
          description: "A right-hand panel. Below the xl breakpoint a button in the top bar opens it as a sheet.",
        },
        { name: "asideLabel", type: "string", default: `"Details"`, description: "Names the panel and its button." },
        {
          name: "asideOpen, onAsideOpenChange",
          type: "boolean, (open: boolean) => void",
          description: "Set both to open the sheet yourself, for example when someone picks a row.",
        },
        { name: "variant", type: `"flush" | "inset"`, default: `"flush"`, description: "Inset lifts the content onto a rounded card." },
        { name: "top", type: "React.ReactNode", description: "Sits above the card in the inset variant, such as tabs." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
    {
      component: "AppSidebar",
      props: [
        {
          name: "workspace",
          type: "{ name: string; mark: React.ReactNode; plan?: string; tint?: string }",
          description: "The name and logo at the top. tint is a background class for the logo.",
        },
        { name: "sections", type: "{ label?: string; items: NavItem[] }[]", description: "Groups of links." },
        { name: "active", type: "string", description: "Label of the current item." },
        { name: "onSelect", type: "(label: string) => void", description: "Runs when an item is clicked." },
        { name: "onSearch", type: "() => void", description: "Adds a search button." },
        { name: "user", type: "{ name: string; detail?: string; action?: React.ReactNode }", description: "The person at the bottom." },
        { name: "footer", type: "React.ReactNode", description: "Sits above the person, such as a usage card." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
    {
      component: "NavItem",
      props: [
        { name: "label", type: "string", description: "The text. It must be unique in the sidebar." },
        { name: "icon", type: "LucideIcon", description: "An icon from lucide-react." },
        { name: "tint", type: "string", description: "A background class that puts the icon in a colored tile." },
        { name: "badge", type: "React.ReactNode", description: "A count or a pill at the end." },
        { name: "items", type: "NavItem[]", description: "Nested items that fold." },
      ],
    },
    {
      component: "Breadcrumb",
      props: [
        { name: "items", type: "(string | Crumb)[]", description: "The path. The last one is the current page, and the only one shown on phones. Pass objects with an href to make links." },
        { name: "onNavigate", type: "(item: Crumb) => void", description: "Called instead of following a link. Use it with a router." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the sidebar, the top bar and the page." },
    { keys: "Enter, Space", action: "Opens an item or folds its group." },
    { keys: "Escape", action: "Closes the drawer on small screens." },
  ],
} satisfies Doc
