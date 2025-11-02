import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function SobrePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="container py-12 md:py-24 lg:py-32">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:grid-cols-2">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Sobre a GB Consulting</h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Especialistas na compra, venda e intermediação de veículos, sempre prezando por veículos de
                  procedência e qualidade comprovada.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative h-[400px] w-full overflow-hidden rounded-xl">
                <img
                  src="/placeholder.svg?height=400&width=600"
                  alt="GB Consulting"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-100 dark:bg-gray-800">
          <div className="container py-12 md:py-24 lg:py-32">
            <div className="grid gap-6">
              <div className="space-y-2 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Nossa História</h2>
              </div>
              <div className="mx-auto max-w-3xl space-y-4 text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                <p>
                  A GB Consulting nasceu da paixão por automóveis e do compromisso com a excelência. Fundada com o
                  objetivo de oferecer um serviço diferenciado no mercado de compra e venda de veículos, nossa empresa
                  se destaca pela transparência e pela qualidade dos veículos comercializados.
                </p>
                <p>
                  Ao longo dos anos, construímos uma reputação sólida baseada na confiança e na satisfação dos nossos
                  clientes. Cada veículo que passa por nossas mãos é cuidadosamente avaliado e verificado, garantindo
                  procedência e qualidade.
                </p>
                <p>
                  Nossa missão é proporcionar a melhor experiência possível na aquisição ou venda de um veículo,
                  oferecendo atendimento personalizado e soluções que atendam às necessidades específicas de cada
                  cliente.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="container py-12 md:py-24 lg:py-32">
          <div className="grid gap-6">
            <div className="space-y-2 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Nossos Valores</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm">
                <div className="rounded-full bg-gray-100 p-4 dark:bg-gray-800">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Confiança</h3>
                <p className="text-center text-gray-500 dark:text-gray-400">
                  Construímos relacionamentos baseados na transparência e na honestidade.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm">
                <div className="rounded-full bg-gray-100 p-4 dark:bg-gray-800">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M20 7h-9" />
                    <path d="M14 17H5" />
                    <circle cx="17" cy="17" r="3" />
                    <circle cx="7" cy="7" r="3" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Excelência</h3>
                <p className="text-center text-gray-500 dark:text-gray-400">
                  Buscamos a perfeição em cada detalhe, oferecendo sempre o melhor.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm">
                <div className="rounded-full bg-gray-100 p-4 dark:bg-gray-800">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Atendimento</h3>
                <p className="text-center text-gray-500 dark:text-gray-400">
                  Oferecemos um atendimento personalizado e focado nas necessidades do cliente.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
