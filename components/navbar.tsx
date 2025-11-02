"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 z-40 w-full transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50" : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 5 }}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                isScrolled ? "bg-slate-900" : "bg-white/20 backdrop-blur-sm border border-white/30"
              }`}
            >
              <span className={`font-bold text-lg ${isScrolled ? "text-white" : "text-white"}`}>GB</span>
            </motion.div>
            <div className="hidden md:block">
              <span className={`text-xl font-bold transition-colors ${isScrolled ? "text-slate-900" : "text-white"}`}>
                GB Consulting
              </span>
              <div className={`text-xs transition-colors ${isScrolled ? "text-gray-500" : "text-white/80"}`}>
                Veículos Premium
              </div>
            </div>
          </Link>
        </motion.div>

        <nav className="hidden md:flex gap-8">
          {[
            { href: "/", label: "Início" },
            { href: "/veiculos", label: "Estoque" },
            { href: "/sobre", label: "Sobre Nós" },
            { href: "/contato", label: "Contato" },
          ].map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={item.href}
                className={`text-sm font-medium transition-colors hover:scale-105 transform duration-200 ${
                  isScrolled ? "text-gray-700 hover:text-slate-900" : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div
            className={`hidden lg:flex items-center gap-2 text-sm transition-colors ${
              isScrolled ? "text-gray-600" : "text-white/80"
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>+55 (XX) XXXXX-XXXX</span>
          </div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              asChild
              className={`hidden md:flex transition-all duration-300 ${
                isScrolled
                  ? "bg-slate-900 hover:bg-slate-800 text-white"
                  : "bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white hover:text-slate-900"
              }`}
            >
              <Link href="/contato">Fale Conosco</Link>
            </Button>
          </motion.div>

          <Button
            variant="outline"
            size="icon"
            className={`md:hidden transition-all ${
              isScrolled
                ? "border-gray-300 text-gray-700 hover:bg-gray-100"
                : "border-white/30 text-white hover:bg-white/20"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="container md:hidden border-t bg-white/95 backdrop-blur-md"
          >
            <nav className="flex flex-col gap-4 py-4">
              {[
                { href: "/", label: "Início" },
                { href: "/veiculos", label: "Estoque" },
                { href: "/sobre", label: "Sobre Nós" },
                { href: "/contato", label: "Contato" },
              ].map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-gray-700 hover:text-slate-900 transition-colors block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                <Button asChild className="w-full mt-2 bg-slate-900 hover:bg-slate-800">
                  <Link href="/contato" onClick={() => setIsMenuOpen(false)}>
                    Fale Conosco
                  </Link>
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
