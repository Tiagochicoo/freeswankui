import { Lamp, Podcast, Rss } from "lucide-react"

import { SiteFooter } from "@/components/swank/blocks/site-footer"

export default function Demo() {
  return (
    <SiteFooter
      wordmark="lantern"
      brand={
        <>
          <Lamp className="size-5 text-amber-500" />
          Lantern
        </>
      }
      text="Street lights that listen to the people who walk under them."
      status={{ label: "All 8,214 lights on", href: "#status" }}
      legal="Lantern Cooperative, owned by its towns"
      columns={[
        {
          title: "For towns",
          links: [
            { label: "Start a trial", href: "#trial" },
            { label: "Maintenance", href: "#fix" },
            { label: "Energy report", href: "#energy", tag: "New" },
          ],
        },
        {
          title: "For people",
          links: [
            { label: "Report a dark spot", href: "#dark" },
            { label: "Dim my street", href: "#dim" },
            { label: "Bats and moths", href: "#bats" },
          ],
        },
        {
          title: "Lantern",
          links: [
            { label: "Members", href: "#members" },
            { label: "Jobs", href: "#jobs" },
            { label: "Write to us", href: "#write" },
          ],
        },
      ]}
      social={[
        { label: "News feed", href: "#feed", icon: <Rss /> },
        { label: "Podcast", href: "#podcast", icon: <Podcast /> },
      ]}
    />
  )
}
