"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Eye, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

// Dados com as imagens reais da GB Consulting
const featuredVehicles = [
  {
    id: "1",
    title: "Mercedes-Benz E250 Avantgarde 2.0 Turbo",
    year: 2017,
    price: "R$ 159.900",
    km: "50.000",
    fuel: "Gasolina",
    transmission: "Automático",
    image: "/images/mercedes-side.jpg",
    isNew: false,
    highlight: "IPVA 2025 Pago",
  },
  {
    id: "2",
    title: "Porsche 718 Boxster 2.0 Turbo PDK",
    year: 2020,
    price: "R$ 490.000",
    km: "24.600",
    fuel: "Gasolina",
    transmission: "PDK",
    image: "/images/porsche-front.jpg",
    isNew: false,
    highlight: "Miami Blue",
  },
  {
    id: "3",
    title: "Fiat Toro 2.0 Diesel Volcano 4x4",
    year: 2023,
    price: "R$ 143.000",
    km: "37.470",
    fuel: "Diesel",
    transmission: "Automático",
    image: "/images/fiat-front.jpg",
    isNew: true,
    highlight: "Garantia de Fábrica",
  },
  {
    id: "4",
    title: "Land Rover Discovery Sport HSE",
    year: 2022,
    price: "R$ 359.900",
    km: "18.000",
    fuel: "Diesel",
    transmission: "Automático",
    image: "/placeholder.svg?height=300&width=400",
    isNew: false,
  },
  {
    id: "5",
    title: "Volvo XC60 T8 Inscription",
    year: 2023,
    price: "R$ 419.900",
    km: "8.000",
    fuel: "Híbrido",
    transmission: "Automático",
    image: "/placeholder.svg?height=300&width=400",
    isNew: true,
  },
  {
    id: "6",
    title: "BMW X3 xDrive20i X Line",
    year: 2021,
    price: "R$ 329.900",
    km: "22.000",
    fuel: "Gasolina",
    transmission: "Automático",
    image: "/placeholder.svg?height=300&width=400",
    isNew: false,
  },
]

export function FeaturedVehicles() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredVehicles.map((vehicle, index) => (
        <motion.div
          key={vehicle.id}
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
        >
          <Card className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300">
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden">
                <motion.img
                  src={vehicle.image}
                  alt={vehicle.title}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              {vehicle.isNew && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium"
                >
                  Novo
                </motion.div>
              )}
              {vehicle.highlight && !vehicle.isNew && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium"
                >
                  {vehicle.highlight}
                </motion.div>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button size="icon" variant="secondary" className="w-8 h-8 bg-white/90 hover:bg-white">
                    <Heart className="w-4 h-4" />
                  </Button>
                </motion.div>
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

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-slate-900">{vehicle.price}</div>
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button asChild className="w-full bg-slate-900 hover:bg-slate-800">
                    <Link href={`/veiculos/${vehicle.id}`} className="flex items-center justify-center gap-2">
                      <Eye className="w-4 h-4" />
                      Ver Detalhes
                    </Link>
                  </Button>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
