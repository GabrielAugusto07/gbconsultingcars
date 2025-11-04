"use client"

import { useState } from "react"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import CarNews from "@/components/car-news"

export function SearchSection() {
  const [searchData, setSearchData] = useState({
    marca: "",
    modelo: "",
    anoMin: "",
    anoMax: "",
    precoMin: "",
    precoMax: "",
  })

  const handleSearch = () => {
    // Implementar lógica de busca
    console.log("Buscar veículos:", searchData)
  }

  return (
    <section className="py-12 bg-white border-b">
      <div className="container">
        <div className="bg-gray-50 rounded-2xl p-6 md:p-8">
          <div className="mb-6">
            <CarNews />
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Encontre seu veículo ideal</h2>
            <p className="text-gray-600">Use os filtros abaixo para encontrar exatamente o que você procura</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Marca</label>
              <Select
                value={searchData.marca}
                onValueChange={(value) => setSearchData({ ...searchData, marca: value })}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
                  <SelectItem value="bmw">BMW</SelectItem>
                  <SelectItem value="audi">Audi</SelectItem>
                  <SelectItem value="land-rover">Land Rover</SelectItem>
                  <SelectItem value="volvo">Volvo</SelectItem>
                  <SelectItem value="porsche">Porsche</SelectItem>
                  <SelectItem value="jeep">Jeep</SelectItem>
                  <SelectItem value="toyota">Toyota</SelectItem>
                  <SelectItem value="honda">Honda</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Modelo</label>
              <Select
                value={searchData.modelo}
                onValueChange={(value) => setSearchData({ ...searchData, modelo: value })}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="c180">C 180</SelectItem>
                  <SelectItem value="x3">X3</SelectItem>
                  <SelectItem value="q5">Q5</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Ano Mín.</label>
              <Select
                value={searchData.anoMin}
                onValueChange={(value) => setSearchData({ ...searchData, anoMin: value })}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="2010" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 14 }, (_, i) => 2010 + i).map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Ano Máx.</label>
              <Select
                value={searchData.anoMax}
                onValueChange={(value) => setSearchData({ ...searchData, anoMax: value })}
              >
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="2023" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 14 }, (_, i) => 2010 + i).map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Preço Mín.</label>
              <Input
                type="text"
                placeholder="R$ 50.000"
                className="bg-white"
                value={searchData.precoMin}
                onChange={(e) => setSearchData({ ...searchData, precoMin: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Preço Máx.</label>
              <Input
                type="text"
                placeholder="R$ 500.000"
                className="bg-white"
                value={searchData.precoMax}
                onChange={(e) => setSearchData({ ...searchData, precoMax: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <Button onClick={handleSearch} size="lg" className="bg-slate-900 hover:bg-slate-800 px-8">
              <Search className="w-5 h-5 mr-2" />
              Buscar Veículos
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
