"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"
import CepInput from "./cep-input"
import FipeLookup from "./fipe-lookup"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formKey, setFormKey] = useState(0)
  const [fipePrice, setFipePrice] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulação de envio do formulário
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Mensagem enviada",
      description: "Entraremos em contato em breve.",
    })

    setIsSubmitting(false)

    // Limpar o formulário
    e.currentTarget.reset()
    // Remontar subcomponentes controlados (ex: CepInput) para limpar estados internos
    setFormKey((k) => k + 1)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 p-6">
      <div className="grid gap-2">
        <Label htmlFor="name">Nome</Label>
        <Input id="name" name="name" required />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" type="email" required />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="phone">Telefone</Label>
        <Input id="phone" name="phone" type="tel" required />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="subject">Assunto</Label>
        <Input id="subject" name="subject" required />
      </div>

      {/* CEP / Endereço */}
      <div key={formKey}>
        <CepInput />

        {/* FIPE lookup: marca / modelo / ano */}
        <div className="mt-4">
          <FipeLookup onPriceChange={(p) => setFipePrice(p)} />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">Mensagem</Label>
        <Textarea id="message" name="message" className="min-h-[120px]" required />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Enviando..." : "Enviar mensagem"}
      </Button>
    </form>
  )
}
