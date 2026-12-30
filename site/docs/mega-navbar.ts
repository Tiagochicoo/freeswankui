import type { Doc } from "../doc-types"

export default {
  usage: `import { MegaNavbar } from "@/components/swank/blocks/mega-navbar"

<MegaNavbar
  brand="Tandem"
  groups={[
    {
      label: "Tours",
      links: [{ title: "Weekend", text: "Two nights by the river", href: "/weekend", icon: <Tent /> }],
    },
  ]}
  links={[{ label: "Prices", href: "/prices" }]}
  action={{ label: "Book a ride", href: "/book" }}
/>`,
  api: [
    {
      component: "MegaNavbar",
      props: [
        { name: "brand", type: `React.ReactNode`, description: "The logo and the name." },
        { name: "groups", type: `NavGroup[]`, description: "The words that open a panel." },
        { name: "links", type: `{ label: string; href: string }[]`, description: "Plain links after the groups." },
        { name: "action", type: `{ label: string; href: string }`, description: "The button at the end." },
        { name: "className", type: `string`, description: "Extra classes for the outer element." },
      ],
    },
    {
      component: "NavGroup",
      props: [
        { name: "label", type: `string`, description: "The word in the bar." },
        { name: "links", type: `{ title: string; text: string; href: string; icon: React.ReactNode }[]`, description: "The rows in the panel. More than three go in two columns." },
        { name: "feature", type: `{ title: string; text: string; href: string; art: React.ReactNode }`, description: "A picture with a link, at the side of the panel." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tab", action: "Moves through the bar and the open panel." },
    { keys: "Enter, Space", action: "Open and close a panel." },
    { keys: "Escape", action: "Closes the panel or the menu, and returns to its button." },
  ],
} satisfies Doc
