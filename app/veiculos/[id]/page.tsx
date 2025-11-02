import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { VehicleGallery } from "@/components/vehicle-gallery"
import { VehicleDetails } from "@/components/vehicle-details"
import { VehicleContactForm } from "@/components/vehicle-contact-form"
import { getVehicleById } from "@/lib/vehicles-data"

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const vehicle = getVehicleById(params.id)

  if (!vehicle) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container py-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/veiculos" className="flex items-center">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Voltar para veículos
            </Link>
          </Button>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <VehicleGallery images={vehicle.images} title={vehicle.title} />
            <div>
              <VehicleDetails vehicle={vehicle} />
              <VehicleContactForm vehicleId={vehicle.id} vehicleTitle={vehicle.title} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
