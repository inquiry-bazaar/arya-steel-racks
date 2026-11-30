import { company } from "./content"

const SITE = "Arya Display Rack"

export const pageSeo = {
  blogs: {
    title: `Display Steel Rack Guides & Retail Tips | Arya Insulation`,
    description:
      "Guides on choosing display steel racks, shelf load, powder-coated finishes and retail store layouts, written by the Arya Insulation manufacturing team.",
  },
}

export function buildMetadata({ title, description }) {
  return {
    title,
    description,
    openGraph: { title, description, siteName: company?.name || SITE, type: "website" },
  }
}
