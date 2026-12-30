import * as React from "react"

import { DeviceList, type SignedDevice } from "@/components/swank/blocks/device-list"

export default function Demo() {
  const [devices, setDevices] = React.useState<SignedDevice[]>([
    { id: "1", name: "Studio laptop", kind: "laptop", app: "Browser", place: "Porto", seen: "now", here: true },
    { id: "2", name: "Romy's phone", kind: "phone", app: "Mobile app", place: "Porto", seen: "12 minutes ago" },
    { id: "3", name: "Unnamed tablet", kind: "tablet", app: "Browser", place: "Tallinn", seen: "3 hours ago", odd: true },
  ])
  return <DeviceList devices={devices} onDevicesChange={setDevices} />
}
