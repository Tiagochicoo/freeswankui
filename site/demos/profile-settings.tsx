import { ProfileSettings } from "@/components/swank/blocks/profile-settings"

export default function Demo() {
  return (
    <ProfileSettings
      site="kiln.example/"
      onSave={() => new Promise((done) => setTimeout(done, 800))}
      initial={{
        name: "Carla Pinto",
        handle: "carla",
        about: "Ceramics, mostly bowls. Glazes that surprise me too.",
        scene: "arches",
        palette: "clay",
        open: true,
      }}
    />
  )
}
