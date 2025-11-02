"use client"

import { Check, MapPin, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"

interface VehicleDetailsProps {
  vehicle: {
    id: string
    title: string
    year: number
    price: string
    km: string
    color: string
    fuel: string
    transmission: string
    location?: string
    description: string
    features: string[]
    specs?: { name: string; value: string }[]
    highlights?: { name: string; value: string }[]
  }
}

export function VehicleDetails({ vehicle }: VehicleDetailsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">{vehicle.title}</h1>
        <p className="text-2xl font-bold text-primary mt-2">{vehicle.price}</p>
      </div>

      {/* Destaques */}
      {vehicle.highlights && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-green-50 border border-green-200 rounded-lg p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="h-5 w-5 text-green-600" />
            <h3 className="font-semibold text-green-800">Destaques</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {vehicle.highlights.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                <span className="text-sm">
                  <span className="font-medium">{item.name}:</span> {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-lg border p-3 text-center">
          <div className="text-sm text-gray-500">Ano</div>
          <div className="font-medium">{vehicle.year}</div>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="text-sm text-gray-500">Quilometragem</div>
          <div className="font-medium">{vehicle.km} km</div>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="text-sm text-gray-500">Cor</div>
          <div className="font-medium">{vehicle.color}</div>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="text-sm text-gray-500">Combustível</div>
          <div className="font-medium">{vehicle.fuel}</div>
        </div>
      </div>

      {vehicle.location && (
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="h-4 w-4" />
          <span>Localização: {vehicle.location}</span>
        </div>
      )}

      <div>
        <h2 className="text-xl font-semibold">Descrição</h2>
        <p className="mt-2 text-gray-700 dark:text-gray-300">{vehicle.description}</p>
      </div>

      {/* Especificações Técnicas */}
      {vehicle.specs && (
        <div>
          <h2 className="text-xl font-semibold">Especificações Técnicas</h2>
          <div className="mt-2 grid grid-cols-2 gap-4">
            {vehicle.specs.map((spec, index) => (
              <div key={index} className="rounded-lg border p-3">
                <div className="text-sm text-gray-500">{spec.name}</div>
                <div className="font-medium">{spec.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-xl font-semibold">Características</h2>
        <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {vehicle.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
