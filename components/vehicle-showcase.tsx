"use client"

import { motion } from "framer-motion"
import { Award, Shield, Zap } from "lucide-react"

export function VehicleShowcase() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="container">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Mercedes-Benz E250 Avantgarde</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Conheça em detalhes este belíssimo modelo com apenas 50.000km e IPVA 2025 pago
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div whileHover={{ scale: 1.05 }} className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                <img
                  src="/images/mercedes-front.jpg"
                  alt="Mercedes-Benz E250 - Vista Frontal"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                <img
                  src="/images/mercedes-interior.jpg"
                  alt="Mercedes-Benz E250 - Interior Premium"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
            <motion.div whileHover={{ scale: 1.02 }} className="aspect-[16/9] overflow-hidden rounded-2xl shadow-xl">
              <img
                src="/images/mercedes-side.jpg"
                alt="Mercedes-Benz E250 - Vista Lateral"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Desempenho Impressionante</h3>
                  <p className="text-gray-600">
                    Motor 2.0 Turbo com 211cv de potência e torque de 35,7kgfm. Aceleração de 0 a 100km/h em apenas 7,4
                    segundos com tração traseira.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Segurança Completa</h3>
                  <p className="text-gray-600">
                    Oito airbags, freios ABS + BAS + EBD, controle de estabilidade e tração, faróis Full LED e sensores
                    de estacionamento.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Conforto Premium</h3>
                  <p className="text-gray-600">
                    Bancos em couro com ajustes elétricos, ar-condicionado digital de 3 zonas, central multimídia com
                    GPS e sistema de som premium.
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-2xl p-6 text-white"
            >
              <h4 className="text-lg font-semibold mb-2">Mercedes-Benz E250 Avantgarde 2.0 Turbo</h4>
              <p className="text-gray-300 text-sm mb-4">
                2017/2017 • 50.000km • IPVA 2025 Pago • 4 Pneus Runflat Novos
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">R$ 159.900</span>
                <span className="text-sm bg-white/20 px-3 py-1 rounded-full">Minas Gerais</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
