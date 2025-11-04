"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { Phone, Mail, MapPin, Star, Shield, Users, Award, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FeaturedVehicles } from "@/components/featured-vehicles"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SearchSection } from "@/components/search-section"
import { PremiumShowcase } from "@/components/premium-showcase"
import CarNews from "@/components/car-news"

export default function Home() {
  const heroRef = useRef(null)
  const statsRef = useRef(null)
  const featuresRef = useRef(null)

  const heroInView = useInView(heroRef, { once: true })
  const statsInView = useInView(statsRef, { once: true })
  const featuresInView = useInView(featuresRef, { once: true })

  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background with parallax */}
          <motion.div
            style={{ y: heroY }}
            className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-black"
          >
            <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
          </motion.div>

          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.1, 0],
                  scale: [0, 1, 0],
                  x: [0, Math.random() * 100 - 50],
                  y: [0, Math.random() * 100 - 50],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: Math.random() * 2,
                }}
                className="absolute w-2 h-2 bg-white rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          <motion.div style={{ opacity: heroOpacity }} className="relative container z-10 text-center text-white">
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={heroInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <motion.h1
                className="text-6xl md:text-8xl font-bold mb-6 tracking-tight"
                initial={{ scale: 0.8 }}
                animate={heroInView ? { scale: 1 } : {}}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              >
                <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                  GB CONSULTING
                </span>
              </motion.h1>

              <motion.div
                initial={{ width: 0 }}
                animate={heroInView ? { width: "100%" } : {}}
                transition={{ duration: 1, delay: 0.8 }}
                className="h-px bg-gradient-to-r from-transparent via-white to-transparent mb-8 max-w-md mx-auto"
              />

              <motion.p
                className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-light leading-relaxed"
                initial={{ y: 50, opacity: 0 }}
                animate={heroInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Especialistas na compra, venda e intermediação de{" "}
                <span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text font-medium">
                  veículos premium
                </span>
                <br />
                Qualidade garantida e procedência comprovada
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                initial={{ y: 50, opacity: 0 }}
                animate={heroInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <Button
                  size="lg"
                  className="group bg-white text-black hover:bg-gray-100 px-8 py-4 text-lg font-medium transition-all duration-300 hover:scale-105"
                  asChild
                >
                  <Link href="/veiculos" className="flex items-center gap-2">
                    Ver Estoque
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="group border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg font-medium transition-all duration-300 hover:scale-105"
                  asChild
                >
                  <Link href="/contato" className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Fale Conosco
                  </Link>
                </Button>
              </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
              >
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="w-1 h-3 bg-white/70 rounded-full mt-2"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Search Section */}
        <SearchSection />

        {/* Stats Section */}
        <section ref={statsRef} className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          <div className="container relative">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={statsInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Números que Impressionam</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Nossa trajetória de sucesso reflete nosso compromisso com a excelência
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Star, number: "500+", label: "Veículos Vendidos", delay: 0 },
                { icon: Users, number: "1000+", label: "Clientes Satisfeitos", delay: 0.1 },
                { icon: Shield, number: "100%", label: "Procedência", delay: 0.2 },
                { icon: Award, number: "10+", label: "Anos de Experiência", delay: 0.3 },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 50, opacity: 0, scale: 0.8 }}
                  animate={statsInView ? { y: 0, opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: stat.delay }}
                  className="text-center group"
                >
                  <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-slate-900 to-slate-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={statsInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.8, delay: stat.delay + 0.2 }}
                    className="text-4xl font-bold text-slate-900 mb-2"
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Vehicles */}
        <section className="py-20 bg-white">
          <div className="container">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Veículos em Destaque</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Confira nossa seleção especial de veículos premium com qualidade garantida
              </p>
            </motion.div>

            <FeaturedVehicles />

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <Button asChild size="lg" className="bg-slate-900 hover:bg-slate-800 px-8 py-4 text-lg">
                <Link href="/veiculos" className="flex items-center gap-2">
                  Ver Todo o Estoque
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Premium Showcase */}
        <PremiumShowcase />

        {/* Why Choose Us */}
        <section
          ref={featuresRef}
          className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white relative overflow-hidden"
        >
          {/* Animated background */}
          <div className="absolute inset-0">
            <motion.div
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)",
                backgroundSize: "200% 200%",
              }}
            />
          </div>

          <div className="container relative">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={featuresInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-4">Por que escolher a GB Consulting?</h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Nossa experiência e compromisso com a qualidade nos tornam referência no mercado
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Shield,
                  title: "Procedência Garantida",
                  description: "Todos os nossos veículos passam por rigorosa verificação de documentação e histórico",
                  delay: 0,
                },
                {
                  icon: Star,
                  title: "Qualidade Premium",
                  description: "Selecionamos apenas veículos em excelente estado de conservação e manutenção",
                  delay: 0.2,
                },
                {
                  icon: Users,
                  title: "Atendimento Personalizado",
                  description: "Nossa equipe especializada oferece consultoria completa para sua melhor escolha",
                  delay: 0.4,
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 50, opacity: 0 }}
                  animate={featuresInView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.8, delay: feature.delay }}
                  className="text-center group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/10 group-hover:border-white/20 transition-all"
                  >
                    <feature.icon className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="container">
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-4xl font-bold text-slate-900 mb-4">Encontre o veículo dos seus sonhos</h2>
                  <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                    Nossa equipe está pronta para ajudar você a encontrar o veículo perfeito ou vender o seu com as
                    melhores condições do mercado.
                  </p>
                  <div className="space-y-4">
                    {[
                      { icon: Phone, text: "+55 (32) 98765-4321" },
                      { icon: Mail, text: "contato@gbconsulting.com.br" },
                      { icon: MapPin, text: "Av. Brasil, 1234 - Juiz de Fora, Minas Gerais" },
                    ].map((contact, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 group"
                      >
                        <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <contact.icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-gray-700 font-medium">{contact.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      className="w-full md:w-auto bg-slate-900 hover:bg-slate-800 px-8 py-4 text-lg"
                      asChild
                    >
                      <Link href="/contato" className="flex items-center gap-2">
                        Entre em Contato
                        <ArrowRight className="w-5 h-5" />
                      </Link>
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
