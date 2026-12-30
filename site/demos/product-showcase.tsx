import { Hammer, RotateCcw, Truck } from "lucide-react"

import { ProductShowcase } from "@/components/swank/blocks/product-showcase"

export default function Demo() {
  return (
    <ProductShowcase
      product={{
        name: "Window chair",
        price: 260,
        kind: "chair",
        rating: 4.8,
        reviews: 214,
        text: "Built for the spot where the sun lands at four. The seat is wide enough to sit sideways, which is how everybody sits.",
        colors: [
          { name: "Fern", value: "#4f7a64" },
          { name: "Plum", value: "#7a5c94" },
          { name: "Rust", value: "#c96f4a" },
          { name: "Lake", value: "#5b86a8" },
        ],
        sizes: [
          { label: "Low", left: 12 },
          { label: "Standard", left: 4 },
          { label: "Tall", left: 0 },
        ],
        promises: [
          { icon: <Truck />, text: "At your door in four days, already assembled" },
          { icon: <RotateCcw />, text: "Sit in it for 60 days, then decide" },
          { icon: <Hammer />, text: "We repair it for as long as we exist" },
        ],
        details: [
          { title: "Wool and beech", text: "The cover is wool from two farms and comes off for washing. The legs are beech, oiled by hand." },
          { title: "How big is it?", text: "78 cm wide, 84 cm high. It passes through any door wider than 70 cm if you turn it." },
          { title: "Looking after it", text: "Brush it now and then. Tea stains come out with cold water if you are quick." },
        ],
      }}
    />
  )
}
