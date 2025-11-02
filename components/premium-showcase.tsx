"use client"

import { motion } from "framer-motion"
import { Car, Shield, Award } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function PremiumShowcase() {
  const vehicles = [
    {
      id: "1",
      name: "Mercedes-Benz E250",
      subtitle: "Elegância e Sofisticação",
      image: "/images/mercedes-side.jpg",
      price: "R$ 159.900",
      highlights: ["IPVA 2025 Pago", "211cv", "Pneus Runflat Novos"],
      color: "from-slate-900 to-slate-700",
    },
    {
      id: "2",
      name: "Porsche 718 Boxster",
      subtitle: "Pura Adrenalina",
      image: "/images/porsche-side-open.jpg",
      price: "R$ 490.000",
      highlights: ["Miami Blue", "300cv", "0-100 em 4,9s"],
      color: "from-blue-600 to-blue-800",
    },
    {
      id: "3",
      name: "Fiat Toro Volcano",
      subtitle: "Robustez e Tecnologia",
      image: "/images/fiat-side.jpg",
      price: "R$ 143.000",
      highlights: ["4x4", "Garantia de Fábrica", "Diesel"],
      color: "from-red-600 to-red-800",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Nosso Portfólio Premium</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Conheça nossa seleção exclusiva de veículos com fotos reais e informações detalhadas
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-2xl font-bold mb-2">{vehicle.name}</h3>
                    <p className="text-gray-300 mb-4">{vehicle.subtitle}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {vehicle.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{vehicle.price}</span>
                      <Button asChild size="sm" className="bg-white text-black hover:bg-gray-200">
                        <Link href={`/veiculos/${vehicle.id}`}>Ver Detalhes</Link>
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Car className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Diversidade</h3>
            <p className="text-gray-600">Sedan premium, esportivo conversível e pickup robusta para todos os perfis</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Qualidade</h3>
            <p className="text-gray-600">
              Todos os veículos com IPVA pago, documentação em dia e procedência garantida
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Exclusividade</h3>
            <p className="text-gray-600">Veículos únicos com características especiais e cores diferenciadas</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
