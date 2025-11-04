"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Eye, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { vehiclesData } from "@/lib/vehicles-data"

// Adicionando alguns veículos fictícios para completar a lista
const allVehicles = [
  ...vehiclesData,
  {
    id: "4",
    title: "Land Rover Discovery Sport HSE",
    year: 2022,
    price: "R$ 359.900",
    km: "18.000",
    color: "Verde",
    fuel: "Diesel",
    transmission: "Automático",
    image: "/placeholder.svg?height=300&width=400",
    isNew: false,
    category: "suv",
  },
  {
    id: "5",
    title: "Volvo XC60 T8 Inscription",
    year: 2023,
    price: "R$ 419.900",
    km: "8.000",
    color: "Azul",
    fuel: "Híbrido",
    transmission: "Automático",
    image: "/placeholder.svg?height=300&width=400",
    isNew: true,
    category: "suv",
  },
  {
    id: "6",
    title: "BMW X3 xDrive20i X Line",
    year: 2021,
    price: "R$ 329.900",
    km: "22.000",
    color: "Branco",
    fuel: "Gasolina",
    transmission: "Automático",
    image: "/placeholder.svg?height=300&width=400",
    isNew: false,
    category: "suv",
  },
  {
    id: "7",
    title: "Jeep Compass Limited",
    year: 2022,
    price: "R$ 189.900",
    km: "25.000",
    color: "Preto",
    fuel: "Flex",
    transmission: "Automático",
    image: "/placeholder.svg?height=300&width=400",
    isNew: false,
    category: "suv",
  },
  {
    id: "8",
    title: "Toyota Corolla Cross XRX",
    year: 2023,
    price: "R$ 179.900",
    km: "10.000",
    color: "Prata",
    fuel: "Híbrido",
    transmission: "Automático",
    image: "/placeholder.svg?height=300&width=400",
    isNew: true,
    category: "suv",
  },
  {
    id: "9",
    title: "Honda Civic Touring",
    year: 2022,
    price: "R$ 159.900",
    km: "20.000",
    color: "Branco",
    fuel: "Gasolina",
    transmission: "Automático",
    image: "/placeholder.svg?height=300&width=400",
    isNew: false,
    category: "sedan",
  },
]

export function VehicleList() {
  const [currentPage, setCurrentPage] = useState(0)
  const itemsPerPage = 9
  const totalPages = Math.ceil(allVehicles.length / itemsPerPage)

  const startIndex = currentPage * itemsPerPage
  const visibleVehicles = allVehicles.slice(startIndex, startIndex + itemsPerPage)

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {visibleVehicles.map((vehicle) => (
          <Card
            key={vehicle.id}
            className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300"
          >
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden">
                {/* Prefer `image` (legacy/fake entries), otherwise use first from `images` array from vehiclesData */}
                <img
                  src={
                    (vehicle as any).image ?? ((vehicle as any).images && (vehicle as any).images[0]) ?? "/placeholder.svg"
                  }
                  alt={vehicle.title}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
              {((vehicle as any).isNew) && (
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Novo
                </div>
              )}
              {(vehicle as any).highlight && !(vehicle as any).isNew && (
                <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {(vehicle as any).highlight}
                </div>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <Button size="icon" variant="secondary" className="w-8 h-8 bg-white/90 hover:bg-white">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <CardContent className="p-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-slate-900 line-clamp-1 group-hover:text-slate-700">
                  {vehicle.title}
                </h3>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{vehicle.year}</span>
                  <span>{vehicle.km} km</span>
                  <span>{vehicle.fuel}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
                    {vehicle.color}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
                    {vehicle.transmission}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-slate-900">{vehicle.price}</div>
                </div>

                <Button asChild className="w-full bg-slate-900 hover:bg-slate-800">
                  <Link href={`/veiculos/${vehicle.id}`} className="flex items-center justify-center gap-2">
                    <Eye className="w-4 h-4" />
                    Ver Detalhes
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-4">
          <Button variant="outline" size="icon" onClick={prevPage} disabled={currentPage === 0}>
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Página anterior</span>
          </Button>
          <span className="text-sm font-medium">
            Página {currentPage + 1} de {totalPages}
          </span>
          <Button variant="outline" size="icon" onClick={nextPage} disabled={currentPage === totalPages - 1}>
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Próxima página</span>
          </Button>
        </div>
      )}
    </div>
  )
}
