import type { Doc } from "../doc-types"

export default {
  usage: `import { SiteFooter } from "@/components/swank/blocks/site-footer"

<SiteFooter
  brand="Lantern"
  text="Street lights that listen."
  columns={[{ title: "For towns", links: [{ label: "Start a trial", href: "/trial" }] }]}
  legal="Lantern Cooperative"
/>`,
  api: [
    {
      component: "SiteFooter",
      props: [
        { name: "brand", type: `React.ReactNode`, description: "The logo and the name." },
        { name: "text", type: `string`, description: "One line about what you do." },
        { name: "columns", type: `{ title: string; links: { label: string; href: string; tag?: string }[] }[]`, description: "The links. A tag puts a small badge after one." },
        { name: "children", type: `React.ReactNode`, description: "Sits under the text, such as a form to sign up for mail." },
        { name: "status", type: `{ label: string; href: string; ok?: boolean }`, description: "A light and a line about how things run. Amber when ok is false." },
        { name: "legal", type: `string`, description: "The line at the bottom." },
        { name: "social", type: `{ label: string; href: string; icon: React.ReactNode }[]`, description: "Icon links next to the theme switch." },
        { name: "wordmark", type: `string`, description: "Set very large along the bottom edge." },
        { name: "className", type: `string`, description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
