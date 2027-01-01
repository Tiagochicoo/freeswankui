import type { Doc } from "../doc-types"

export default {
  usage: `import { ServiceStatus } from "@/components/swank/service-status"

<ServiceStatus services={services} today={today} />`,
  api: [
    {
      component: "ServiceStatus",
      props: [
        { name: "services", type: "StatusService[]", description: "Each service, with one entry per day. Give them all the same number of days." },
        { name: "incidents", type: "StatusIncident[]", description: "What went wrong, newest first." },
        { name: "today", type: "Date", description: "The last day shown." },
        { name: "checked", type: "string", description: 'When it was last checked, such as "a minute ago".' },
      ],
    },
  ],
} satisfies Doc
