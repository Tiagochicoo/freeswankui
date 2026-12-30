import { PortfolioIntro } from "@/components/swank/blocks/portfolio-intro"

export default function Demo() {
  return (
    <PortfolioIntro
      name="Britt Nyholm"
      status="Free from September"
      line={
        <>
          I draw buildings that <span className="text-orange-700 dark:text-orange-400">people want to touch.</span>
        </>
      }
      text="Architect and model maker. Small schools, quiet libraries and one very good bus stop."
      links={[
        { label: "Work", href: "#work" },
        { label: "Path", href: "#path" },
        { label: "Notes", href: "#notes" },
      ]}
      action={{ label: "Say hello", href: "#hello" }}
    />
  )
}
