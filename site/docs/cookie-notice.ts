import type { Doc } from "../doc-types"

export default {
  usage: `import { CookieNotice } from "@/components/swank/cookie-notice"

<CookieNotice kinds={kinds} onChoose={onChoose} />`,
  api: [
    {
      component: "CookieNotice",
      props: [
        { name: "title", type: "string", default: '"Cookies on this site"', description: "The heading." },
        { name: "children", type: "React.ReactNode", description: "The content." },
        { name: "kinds", type: "CookieKind[]", description: "Required." },
        {
          name: "onChoose",
          type: "(allowed: string[]) => void",
          description: "Called with the values of the kinds that were allowed. Save them, and stop showing the notice.",
        },
        {
          name: "defaultAllowed",
          type: "string[]",
          description: "Kinds that were allowed before, for when someone comes back to change their mind.",
        },
        { name: "policy", type: "{ label: string; href: string }", description: "Link to the full policy." },
        { name: "fixed", type: "boolean", description: "Puts the notice in a corner of the screen." },
      ],
    },
  ],
} satisfies Doc
