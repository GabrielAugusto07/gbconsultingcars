import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { VehicleList } from "@/components/vehicle-list"
import { VehicleFilters } from "@/components/vehicle-filters"
import { SearchSection } from "@/components/search-section"

export default function VeiculosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-8 bg-gray-50">
          <div className="container">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900 mb-4">Nosso Estoque</h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Confira nossa seleção completa de veículos premium com procedência e qualidade garantidas.
              </p>
            </div>
          </div>
        </section>

        <SearchSection />

        <section className="py-12">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
              <aside className="hidden lg:block">
                <div className="sticky top-24">
                  <VehicleFilters />
                </div>
              </aside>
              <div>
                <div className="flex items-center justify-between mb-6">
                  <p className="text-gray-600">Mostrando 24 de 156 veículos</p>
                  <select className="border rounded-lg px-3 py-2 text-sm">
                    <option>Mais recentes</option>
                    <option>Menor preço</option>
                    <option>Maior preço</option>
                    <option>Menor quilometragem</option>
                  </select>
                </div>
                <VehicleList />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
