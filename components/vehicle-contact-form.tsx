"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"
import CepInput from "./cep-input"

interface VehicleContactFormProps {
  vehicleId: string
  vehicleTitle: string
}

export function VehicleContactForm({ vehicleId, vehicleTitle }: VehicleContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formKey, setFormKey] = useState(0)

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
    <div className="mt-8 rounded-lg border p-6">
      <h2 className="text-xl font-semibold">Interessado neste veículo?</h2>
      <p className="mt-2 text-gray-500">Preencha o formulário abaixo e entraremos em contato com você.</p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <input type="hidden" name="vehicleId" value={vehicleId} />
        <input type="hidden" name="vehicleTitle" value={vehicleTitle} />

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

        {/* CEP / Endereço */}
        <div key={formKey}>
          <CepInput />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="message">Mensagem</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Olá, tenho interesse neste veículo e gostaria de mais informações."
            className="min-h-[100px]"
            required
          />
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Enviando..." : "Enviar mensagem"}
        </Button>
      </form>
    </div>
  )
}
