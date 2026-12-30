import type { Doc } from "../doc-types"

export default {
  usage: `import { BreadcrumbNav } from "@/components/swank/breadcrumb"

<BreadcrumbNav
  items={[
    { label: "Projects", href: "/projects" },
    { label: "Website", href: "/projects/website" },
    { label: "Settings" },
  ]}
/>`,
  api: [
    {
      component: "BreadcrumbNav",
      props: [
        { name: "items", type: `Crumb[]`, description: "The way from the top to here. The last one is the current page." },
        { name: "max", type: `number`, default: `4`, description: "A longer trail folds its middle into a menu." },
        { name: "onNavigate", type: `(item: Crumb) => void`, description: "Called instead of following the link. Use it with a router." },
        { name: "className", type: `string`, description: "Extra classes for the outer element." },
      ],
    },
    {
      component: "Crumb",
      props: [
        { name: "label", type: `string`, description: "The text." },
        { name: "href", type: `string`, description: "Where it goes. Without it, and without onNavigate, the item is plain text." },
        { name: "icon", type: `React.ReactNode`, description: "An icon before the text." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the links." },
    { keys: "Enter", action: "Follows the link, or opens the folded part." },
  ],
} satisfies Doc
