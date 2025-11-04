import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Instagram, Mail, MapPin, Phone } from "lucide-react"

export default function ContatoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="container py-12 md:py-24 lg:py-32">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Entre em Contato</h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Estamos prontos para ajudar você a encontrar o veículo dos seus sonhos ou a vender o seu com as
                  melhores condições.
                </p>
              </div>
              <div className="space-y-4 text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  <span>+55 (32) 98765-4321</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  <span>contato@gbconsulting.com.br</span>
                </div>
                <div className="flex items-center gap-2">
                  <Instagram className="h-5 w-5" />
                  <span>@gbconsulting</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 mt-1" />
                  <span>Av. Brasil, 1234 - Centro, Juiz de Fora - Minas Gerais, CEP: 36020-110</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg border bg-background shadow-sm">
              <ContactForm />
            </div>
          </div>
        </section>

        <section className="container py-12">
          <div className="rounded-lg border overflow-hidden">
            <div className="h-[400px] w-full">
              {/* Aqui você pode integrar um mapa do Google Maps */}
              <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                <p className="text-gray-500">Mapa será exibido aqui</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
